import List "mo:core/List";
import Map "mo:core/Map";
import MarksLib "../lib/marks";
import StudentLib "../lib/students";
import AcademicLib "../lib/academics";
import AuthLib "../lib/auth";
import MarksTypes "../types/marks";
import StudentTypes "../types/students";
import AcademicTypes "../types/academics";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  marks : List.List<MarksTypes.MarksRecord>,
  students : List.List<StudentTypes.Student>,
  subjects : List.List<AcademicTypes.Subject>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
) {
  var nextMarksId : Nat = 201;  // 1-200 reserved for seeded demo data

  public query ({ caller }) func getMyMarks() : async [MarksTypes.MarksRecord] {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null [];
      case (?s) MarksLib.getStudentMarks(marks, s.id);
    };
  };

  public query ({ caller }) func getStudentMarks(studentId : Common.UserId) : async [MarksTypes.MarksRecord] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    MarksLib.getStudentMarks(marks, studentId);
  };

  public query ({ caller }) func getSubjectMarks(subjectId : Nat) : async [MarksTypes.MarksRecord] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    MarksLib.getSubjectMarks(marks, subjectId);
  };

  public shared ({ caller }) func upsertMarks(input : MarksTypes.MarksInput) : async Nat {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return 0;
    let id = MarksLib.upsertMarks(marks, nextMarksId, input);
    if (id == nextMarksId) nextMarksId += 1;
    id;
  };

  public query ({ caller }) func getStudentCGPA(
    studentId : Common.UserId,
    semester : Nat,
    academicYear : Text,
  ) : async ?MarksTypes.CGPAReport {
    let studentName = switch (StudentLib.getById(students, studentId)) {
      case (?s) s.name;
      case null "Unknown";
    };
    MarksLib.computeCGPA(marks, studentId, studentName, semester, academicYear);
  };

  public query ({ caller }) func getClassCGPAReports(
    classId : Nat,
    semester : Nat,
    academicYear : Text,
  ) : async [MarksTypes.CGPAReport] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    // Get enrolled students for classId - collect student IDs from marks filtered by class
    let classStudents = StudentLib.getByClass(students, classId);
    let studentIds = classStudents.map(func(s) { s.id });
    MarksLib.getClassCGPAReports(marks, studentIds, semester, academicYear);
  };

  public query ({ caller }) func getMyCGPA(semester : Nat, academicYear : Text) : async ?MarksTypes.CGPAReport {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null null;
      case (?s) MarksLib.computeCGPA(marks, s.id, s.name, semester, academicYear);
    };
  };
};
