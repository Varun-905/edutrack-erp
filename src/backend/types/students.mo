import Common "common";

module {
  public type Student = {
    id : Common.UserId;
    principalId : Principal;
    name : Text;
    email : Text;
    phone : Text;
    enrollmentDate : Common.Timestamp;
    academicYear : Text;
    classId : Nat;
    photoUrl : Text;
    rollNumber : Text;
    branch : Text;
  };

  public type StudentInput = {
    name : Text;
    email : Text;
    phone : Text;
    enrollmentDate : Common.Timestamp;
    academicYear : Text;
    classId : Nat;
    photoUrl : Text;
    rollNumber : Text;
    branch : Text;
  };
};
