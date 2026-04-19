import List "mo:core/List";
import Map "mo:core/Map";
import AcademicLib "../lib/academics";
import FacultyLib "../lib/faculty";
import AuthLib "../lib/auth";
import AcademicTypes "../types/academics";
import AuthTypes "../types/auth";
import FacultyTypes "../types/faculty";
import Common "../types/common";

mixin (
  subjects : List.List<AcademicTypes.Subject>,
  classes : List.List<AcademicTypes.Class>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
  faculty : List.List<FacultyTypes.Faculty>,
) {
  var nextSubjectId : Nat = 9;   // 1-8 reserved for seeded demo data
  var nextClassId : Nat = 4;     // 1-3 reserved for seeded demo data

  public query ({ caller }) func listSubjects() : async [AcademicTypes.Subject] {
    AcademicLib.listAllSubjects(subjects);
  };

  public query ({ caller }) func getSubject(id : Nat) : async ?AcademicTypes.Subject {
    AcademicLib.getSubjectById(subjects, id);
  };

  public query ({ caller }) func getMySubjects() : async [AcademicTypes.Subject] {
    switch (FacultyLib.getByPrincipal(faculty, caller)) {
      case null [];
      case (?f) AcademicLib.getSubjectsByFaculty(subjects, f.id);
    };
  };

  public shared ({ caller }) func addSubject(input : AcademicTypes.SubjectInput) : async Nat {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return 0;
    let id = AcademicLib.addSubject(subjects, nextSubjectId, input);
    nextSubjectId += 1;
    id;
  };

  public shared ({ caller }) func updateSubject(id : Nat, input : AcademicTypes.SubjectInput) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    AcademicLib.updateSubject(subjects, id, input);
  };

  public query ({ caller }) func listClasses() : async [AcademicTypes.Class] {
    AcademicLib.listAllClasses(classes);
  };

  public query ({ caller }) func getClass(id : Nat) : async ?AcademicTypes.Class {
    AcademicLib.getClassById(classes, id);
  };

  public shared ({ caller }) func addClass(input : AcademicTypes.ClassInput) : async Nat {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return 0;
    let id = AcademicLib.addClass(classes, nextClassId, input);
    nextClassId += 1;
    id;
  };

  public shared ({ caller }) func updateClass(id : Nat, input : AcademicTypes.ClassInput) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    AcademicLib.updateClass(classes, id, input);
  };
};
