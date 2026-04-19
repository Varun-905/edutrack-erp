import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import StudentLib "../lib/students";
import AuthLib "../lib/auth";
import StudentTypes "../types/students";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  students : List.List<StudentTypes.Student>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
) {
  var nextStudentId : Nat = 21;  // 1-20 reserved for seeded demo data

  public query ({ caller }) func listStudents() : async [StudentTypes.Student] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    StudentLib.listAll(students);
  };

  public query ({ caller }) func getStudent(id : Common.UserId) : async ?StudentTypes.Student {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return null;
    StudentLib.getById(students, id);
  };

  public query ({ caller }) func getMyStudentProfile() : async ?StudentTypes.Student {
    StudentLib.getByPrincipal(students, caller);
  };

  public query ({ caller }) func getStudentsByClass(classId : Nat) : async [StudentTypes.Student] {
    if (not AuthLib.hasRole(accounts, caller, #faculty)) return [];
    StudentLib.getByClass(students, classId);
  };

  public shared ({ caller }) func addStudent(
    principalId : Principal,
    input : StudentTypes.StudentInput,
  ) : async Common.UserId {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return 0;
    let now = Time.now();
    let id = StudentLib.add(students, nextStudentId, principalId, input, now);
    nextStudentId += 1;
    id;
  };

  public shared ({ caller }) func updateStudent(
    id : Common.UserId,
    input : StudentTypes.StudentInput,
  ) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    StudentLib.update(students, id, input);
  };
};
