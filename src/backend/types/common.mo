module {
  public type UserId = Nat;
  public type Timestamp = Int;

  public type UserRole = {
    #student;
    #faculty;
    #admin;
  };

  // Shared with frontend — no var fields, no mutable containers
  public type PaginationParams = {
    offset : Nat;
    limit : Nat;
  };
};
