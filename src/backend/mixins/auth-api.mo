import Map "mo:core/Map";
import Time "mo:core/Time";
import AuthLib "../lib/auth";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (accounts : Map.Map<Principal, AuthTypes.UserAccount>) {
  // Register or login — auto-assigns admin role to very first user, seeds demo data on first call
  public shared ({ caller }) func loginOrRegister() : async AuthTypes.UserProfile {
    let now = Time.now();
    switch (accounts.get(caller)) {
      case (?existing) {
        AuthLib.recordLogin(accounts, caller, now);
        let updated = switch (accounts.get(caller)) {
          case (?u) u;
          case null existing;
        };
        {
          name = caller.toText();
          email = "";
          role = updated.role;
          linkedId = updated.linkedId;
        };
      };
      case null {
        // First ever user gets admin
        let role : Common.UserRole = if (accounts.isEmpty()) #admin else #student;
        let account = AuthLib.createAccount(accounts, caller, role, null, now);
        {
          name = caller.toText();
          email = "";
          role = account.role;
          linkedId = account.linkedId;
        };
      };
    };
  };

  public query ({ caller }) func getMyProfile() : async ?AuthTypes.UserProfile {
    switch (accounts.get(caller)) {
      case null null;
      case (?acc) ?{
        name = caller.toText();
        email = "";
        role = acc.role;
        linkedId = acc.linkedId;
      };
    };
  };

  public shared ({ caller }) func assignUserRole(
    targetPrincipal : Principal,
    role : Common.UserRole,
    linkedId : ?Common.UserId,
  ) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) {
      return; // silently fail or could trap
    };
    let now = Time.now();
    AuthLib.assignRole(accounts, targetPrincipal, role, linkedId, now);
  };

  public query ({ caller }) func listAccounts() : async [AuthTypes.UserAccount] {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return [];
    accounts.values().toArray();
  };
};
