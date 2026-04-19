import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import FacultyLib "../lib/faculty";
import AuthLib "../lib/auth";
import FacultyTypes "../types/faculty";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  faculty : List.List<FacultyTypes.Faculty>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
) {
  var nextFacultyId : Nat = 6;  // 1-5 reserved for seeded demo data

  public query ({ caller }) func listFaculty() : async [FacultyTypes.Faculty] {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return [];
    FacultyLib.listAll(faculty);
  };

  public query ({ caller }) func getFaculty(id : Common.UserId) : async ?FacultyTypes.Faculty {
    FacultyLib.getById(faculty, id);
  };

  public query ({ caller }) func getMyFacultyProfile() : async ?FacultyTypes.Faculty {
    FacultyLib.getByPrincipal(faculty, caller);
  };

  public shared ({ caller }) func addFaculty(
    principalId : Principal,
    input : FacultyTypes.FacultyInput,
  ) : async Common.UserId {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return 0;
    let now = Time.now();
    let id = FacultyLib.add(faculty, nextFacultyId, principalId, input, now);
    nextFacultyId += 1;
    id;
  };

  public shared ({ caller }) func updateFaculty(
    id : Common.UserId,
    input : FacultyTypes.FacultyInput,
  ) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    FacultyLib.update(faculty, id, input);
  };
};
