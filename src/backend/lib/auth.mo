import Map "mo:core/Map";
import AuthTypes "../types/auth";
import Common "../types/common";

module {
  public func createAccount(
    accounts : Map.Map<Principal, AuthTypes.UserAccount>,
    principalId : Principal,
    role : Common.UserRole,
    linkedId : ?Common.UserId,
    now : Common.Timestamp,
  ) : AuthTypes.UserAccount {
    let account : AuthTypes.UserAccount = {
      principalId;
      role;
      linkedId;
      createdAt = now;
      lastLogin = now;
      isActive = true;
    };
    accounts.add(principalId, account);
    account;
  };

  public func getRole(
    accounts : Map.Map<Principal, AuthTypes.UserAccount>,
    principalId : Principal,
  ) : ?Common.UserRole {
    switch (accounts.get(principalId)) {
      case (?acc) ?acc.role;
      case null null;
    };
  };

  public func hasRole(
    accounts : Map.Map<Principal, AuthTypes.UserAccount>,
    principalId : Principal,
    requiredRole : Common.UserRole,
  ) : Bool {
    switch (accounts.get(principalId)) {
      case null false;
      case (?acc) {
        switch (requiredRole) {
          case (#student) true; // everyone passes student check
          case (#faculty) {
            switch (acc.role) {
              case (#faculty) true;
              case (#admin) true;
              case (#student) false;
            };
          };
          case (#admin) {
            switch (acc.role) {
              case (#admin) true;
              case _ false;
            };
          };
        };
      };
    };
  };

  public func assignRole(
    accounts : Map.Map<Principal, AuthTypes.UserAccount>,
    principalId : Principal,
    newRole : Common.UserRole,
    linkedId : ?Common.UserId,
    now : Common.Timestamp,
  ) {
    switch (accounts.get(principalId)) {
      case (?existing) {
        accounts.add(principalId, { existing with role = newRole; linkedId });
      };
      case null {
        let _ = createAccount(accounts, principalId, newRole, linkedId, now);
      };
    };
  };

  public func recordLogin(
    accounts : Map.Map<Principal, AuthTypes.UserAccount>,
    principalId : Principal,
    now : Common.Timestamp,
  ) {
    switch (accounts.get(principalId)) {
      case (?existing) {
        accounts.add(principalId, { existing with lastLogin = now });
      };
      case null {};
    };
  };
};
