import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import AttendanceLib "../lib/attendance";
import FacultyLib "../lib/faculty";
import StudentLib "../lib/students";
import AuthLib "../lib/auth";
import AttendanceTypes "../types/attendance";
import StudentTypes "../types/students";
import FacultyTypes "../types/faculty";
import AcademicTypes "../types/academics";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  attendanceRecords : List.List<AttendanceTypes.AttendanceRecord>,
  students : List.List<StudentTypes.Student>,
  subjects : List.List<AcademicTypes.Subject>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
  faculty : List.List<FacultyTypes.Faculty>,
) {
  var nextAttendanceId : Nat = 6001;  // 1-6000 reserved for seeded demo data

  public shared ({ caller }) func markAttendance(input : AttendanceTypes.AttendanceInput) : async Nat {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return 0;
    let facultyMember = switch (FacultyLib.getByPrincipal(faculty, caller)) {
      case (?f) f;
      case null return 0;
    };
    let now = Time.now();
    let id = AttendanceLib.markAttendance(attendanceRecords, nextAttendanceId, facultyMember.id, input, now);
    nextAttendanceId += 1;
    id;
  };

  public shared ({ caller }) func markBulkAttendance(input : AttendanceTypes.BulkAttendanceInput) : async () {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return;
    let facultyMember = switch (FacultyLib.getByPrincipal(faculty, caller)) {
      case (?f) f;
      case null return;
    };
    let now = Time.now();
    let newNextId = AttendanceLib.markBulkAttendance(attendanceRecords, nextAttendanceId, facultyMember.id, input, now);
    nextAttendanceId := newNextId;
  };

  public query ({ caller }) func getMyAttendance() : async [AttendanceTypes.AttendanceRecord] {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null [];
      case (?s) AttendanceLib.getStudentAttendance(attendanceRecords, s.id);
    };
  };

  public query ({ caller }) func getStudentAttendanceSummary(studentId : Common.UserId) : async [AttendanceTypes.StudentAttendanceSummary] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    AttendanceLib.computeStudentSummary(attendanceRecords, students, subjects, studentId);
  };

  public query ({ caller }) func getMyAttendanceSummary() : async [AttendanceTypes.StudentAttendanceSummary] {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null [];
      case (?s) AttendanceLib.computeStudentSummary(attendanceRecords, students, subjects, s.id);
    };
  };

  public query ({ caller }) func getSessionAttendance(subjectId : Nat, date : Common.Timestamp) : async [AttendanceTypes.AttendanceRecord] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    AttendanceLib.getSessionAttendance(attendanceRecords, subjectId, date);
  };

  public query ({ caller }) func getAtRiskStudents(classId : Nat) : async [AttendanceTypes.StudentAttendanceSummary] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    AttendanceLib.getAtRiskStudents(attendanceRecords, students, subjects, classId);
  };

  public query ({ caller }) func getAttendanceTrend(studentId : Common.UserId) : async [AttendanceTypes.AttendanceRecord] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    // Last 30 days filter
    let allStudentRecords = AttendanceLib.getStudentAttendance(attendanceRecords, studentId);
    let now = Time.now();
    let thirtyDaysNs : Int = 30 * 86_400_000_000_000;
    let cutoff = now - thirtyDaysNs;
    allStudentRecords.filter(func(r) { r.date >= cutoff });
  };
};
