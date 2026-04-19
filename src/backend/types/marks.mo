import Common "common";

module {
  public type MarksRecord = {
    id : Nat;
    studentId : Common.UserId;
    subjectId : Nat;
    internalMarks : Float;
    externalMarks : Float;
    totalMarks : Float;
    grade : Text;
    semester : Nat;
    academicYear : Text;
  };

  public type MarksInput = {
    studentId : Common.UserId;
    subjectId : Nat;
    internalMarks : Float;
    externalMarks : Float;
    semester : Nat;
    academicYear : Text;
  };

  public type CGPAReport = {
    studentId : Common.UserId;
    studentName : Text;
    cgpa : Float;
    semester : Nat;
    academicYear : Text;
    subjectGrades : [{ subjectName : Text; grade : Text; marks : Float }];
  };
};
