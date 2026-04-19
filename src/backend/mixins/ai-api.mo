import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import AILib "../lib/ai";
import StudentLib "../lib/students";
import AuthLib "../lib/auth";
import AcademicLib "../lib/academics";
import AITypes "../types/ai";
import AttendanceTypes "../types/attendance";
import StudentTypes "../types/students";
import AcademicTypes "../types/academics";
import AuthTypes "../types/auth";

mixin (
  chatHistory : List.List<AITypes.ChatMessage>,
  attendanceRecords : List.List<AttendanceTypes.AttendanceRecord>,
  students : List.List<StudentTypes.Student>,
  subjects : List.List<AcademicTypes.Subject>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
) {
  var nextChatId : Nat = 1;
  var geminiApiKey : Text = "";

  public query ({ caller }) func getMyAttendancePredictions() : async [AITypes.AttendancePrediction] {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null [];
      case (?s) {
        let allSubjects = AcademicLib.listAllSubjects(subjects);
        let subjectPairs = allSubjects.map(func(sub) { (sub.id, sub.name) });
        AILib.getAllPredictions(attendanceRecords, s.id, subjectPairs);
      };
    };
  };

  public query ({ caller }) func getSubjectPrediction(subjectId : Nat) : async ?AITypes.AttendancePrediction {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null null;
      case (?s) {
        switch (AcademicLib.getSubjectById(subjects, subjectId)) {
          case null null;
          case (?sub) {
            ?AILib.predictAttendance(attendanceRecords, s.id, subjectId, sub.name);
          };
        };
      };
    };
  };

  public shared ({ caller }) func chatWithAI(userMessage : Text) : async Text {
    let (studentId, studentName) = switch (StudentLib.getByPrincipal(students, caller)) {
      case null (0, "Student");
      case (?s) (s.id, s.name);
    };

    let allSubjects = AcademicLib.listAllSubjects(subjects);
    let subjectPairs = allSubjects.map(func(sub) { (sub.id, sub.name) });
    let predictions = AILib.getAllPredictions(attendanceRecords, studentId, subjectPairs);

    let (response, contextType) = AILib.generateRuleBasedResponse(userMessage, studentName, predictions);

    let now = Time.now();
    let _ = AILib.saveChatMessage(chatHistory, nextChatId, studentId, userMessage, response, contextType, now);
    nextChatId += 1;
    response;
  };

  public query ({ caller }) func getMyChatHistory(limit : Nat) : async [AITypes.ChatMessage] {
    let studentId = switch (StudentLib.getByPrincipal(students, caller)) {
      case null 0;
      case (?s) s.id;
    };
    AILib.getChatHistory(chatHistory, studentId, limit);
  };

  public shared ({ caller }) func setGeminiApiKey(key : Text) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    geminiApiKey := key;
  };
};
