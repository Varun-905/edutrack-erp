import Common "common";

module {
  public type Subject = {
    id : Nat;
    name : Text;
    code : Text;
    credits : Nat;
    facultyId : Common.UserId;
    semester : Nat;
    branch : Text;
  };

  public type SubjectInput = {
    name : Text;
    code : Text;
    credits : Nat;
    facultyId : Common.UserId;
    semester : Nat;
    branch : Text;
  };

  public type Class = {
    id : Nat;
    name : Text;
    year : Nat;
    semester : Nat;
    branch : Text;
    enrolledStudentIds : [Common.UserId];
    assignedFacultyIds : [Common.UserId];
    subjectIds : [Nat];
  };

  public type ClassInput = {
    name : Text;
    year : Nat;
    semester : Nat;
    branch : Text;
    enrolledStudentIds : [Common.UserId];
    assignedFacultyIds : [Common.UserId];
    subjectIds : [Nat];
  };
};
