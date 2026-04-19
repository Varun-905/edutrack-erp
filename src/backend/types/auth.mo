import Common "common";

module {
  public type UserAccount = {
    principalId : Principal;
    role : Common.UserRole;
    linkedId : ?Common.UserId;  // studentId or facultyId
    createdAt : Common.Timestamp;
    lastLogin : Common.Timestamp;
    isActive : Bool;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    role : Common.UserRole;
    linkedId : ?Common.UserId;
  };
};
