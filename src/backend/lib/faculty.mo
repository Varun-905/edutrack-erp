import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import FacultyTypes "../types/faculty";
import Common "../types/common";

module {
  public func listAll(faculty : List.List<FacultyTypes.Faculty>) : [FacultyTypes.Faculty] {
    faculty.toArray();
  };

  public func getById(faculty : List.List<FacultyTypes.Faculty>, id : Common.UserId) : ?FacultyTypes.Faculty {
    faculty.find(func(f) { f.id == id });
  };

  public func getByPrincipal(faculty : List.List<FacultyTypes.Faculty>, principalId : Principal) : ?FacultyTypes.Faculty {
    faculty.find(func(f) { f.principalId == principalId });
  };

  public func add(
    faculty : List.List<FacultyTypes.Faculty>,
    nextId : Nat,
    principalId : Principal,
    input : FacultyTypes.FacultyInput,
    createdAt : Common.Timestamp,
  ) : Common.UserId {
    let _ = createdAt;
    let f : FacultyTypes.Faculty = {
      id = nextId;
      principalId;
      name = input.name;
      email = input.email;
      phone = input.phone;
      subjectExpertise = input.subjectExpertise;
      assignedClassIds = input.assignedClassIds;
      department = input.department;
      designation = input.designation;
      joinDate = input.joinDate;
    };
    faculty.add(f);
    nextId;
  };

  public func update(
    faculty : List.List<FacultyTypes.Faculty>,
    id : Common.UserId,
    input : FacultyTypes.FacultyInput,
  ) {
    faculty.mapInPlace(func(f) {
      if (f.id == id) {
        { f with
          name = input.name;
          email = input.email;
          phone = input.phone;
          subjectExpertise = input.subjectExpertise;
          assignedClassIds = input.assignedClassIds;
          department = input.department;
          designation = input.designation;
          joinDate = input.joinDate;
        }
      } else f
    });
  };

  // Seed 5 demo faculty; returns new nextId
  public func seedSampleData(faculty : List.List<FacultyTypes.Faculty>, nextId : Nat) : Nat {
    let now : Common.Timestamp = Time.now();
    let demoFaculty : [(Text, Text, Text, Text, Text, [Text], [Nat])] = [
      ("Dr. P. Ramakrishna", "p.ramakrishna@college.edu", "+91-9800000001", "CSE", "Professor",           ["DBMS","OS"],    [1,2]),
      ("Dr. S. Lakshmi",     "s.lakshmi@college.edu",     "+91-9800000002", "CSE", "Assoc. Professor",    ["DSA","Networks"],[1,2]),
      ("Prof. K. Murali",    "k.murali@college.edu",      "+91-9800000003", "ECE", "Professor",           ["Math","Physics"],[3]),
      ("Dr. R. Priya",       "r.priya@college.edu",       "+91-9800000004", "MECH","Asst. Professor",     ["Chemistry"],   [3]),
      ("Prof. A. Suresh",    "a.suresh@college.edu",      "+91-9800000005", "Humanities","Lecturer",      ["English"],     [1,2,3]),
    ];
    var id = nextId;
    for ((name, email, phone, dept, desig, expertise, classIds) in demoFaculty.values()) {
      let f : FacultyTypes.Faculty = {
        id;
        principalId = Principal.fromText("aaaaa-aa");
        name;
        email;
        phone;
        subjectExpertise = expertise;
        assignedClassIds = classIds;
        department = dept;
        designation = desig;
        joinDate = now;
      };
      faculty.add(f);
      id += 1;
    };
    id;
  };
};
