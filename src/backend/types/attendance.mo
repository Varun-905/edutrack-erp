import Common "common";

module {
  public type AttendanceStatus = { #present; #absent };

  public type AttendanceRecord = {
    id : Nat;
    date : Common.Timestamp;
    subjectId : Nat;
    studentId : Common.UserId;
    status : AttendanceStatus;
    markedByFacultyId : Common.UserId;
    markedAt : Common.Timestamp;
    classId : Nat;
  };

  public type AttendanceInput = {
    date : Common.Timestamp;
    subjectId : Nat;
    studentId : Common.UserId;
    status : AttendanceStatus;
    classId : Nat;
  };

  public type StudentAttendanceSummary = {
    studentId : Common.UserId;
    studentName : Text;
    subjectId : Nat;
    subjectName : Text;
    totalClasses : Nat;
    attendedClasses : Nat;
    percentage : Float;
    isAtRisk : Bool;
  };

  public type BulkAttendanceInput = {
    date : Common.Timestamp;
    subjectId : Nat;
    classId : Nat;
    records : [{ studentId : Common.UserId; status : AttendanceStatus }];
  };
};
