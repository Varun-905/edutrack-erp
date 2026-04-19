import Common "common";

module {
  public type Faculty = {
    id : Common.UserId;
    principalId : Principal;
    name : Text;
    email : Text;
    phone : Text;
    subjectExpertise : [Text];
    assignedClassIds : [Nat];
    department : Text;
    designation : Text;
    joinDate : Common.Timestamp;
  };

  public type FacultyInput = {
    name : Text;
    email : Text;
    phone : Text;
    subjectExpertise : [Text];
    assignedClassIds : [Nat];
    department : Text;
    designation : Text;
    joinDate : Common.Timestamp;
  };
};
