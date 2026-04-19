import List "mo:core/List";
import AcademicTypes "../types/academics";
import Common "../types/common";

module {
  // --- Subjects ---
  public func listAllSubjects(subjects : List.List<AcademicTypes.Subject>) : [AcademicTypes.Subject] {
    subjects.toArray();
  };

  public func getSubjectById(subjects : List.List<AcademicTypes.Subject>, id : Nat) : ?AcademicTypes.Subject {
    subjects.find(func(s) { s.id == id });
  };

  public func getSubjectsByFaculty(subjects : List.List<AcademicTypes.Subject>, facultyId : Common.UserId) : [AcademicTypes.Subject] {
    subjects.filter(func(s) { s.facultyId == facultyId }).toArray();
  };

  public func addSubject(
    subjects : List.List<AcademicTypes.Subject>,
    nextId : Nat,
    input : AcademicTypes.SubjectInput,
  ) : Nat {
    let sub : AcademicTypes.Subject = {
      id = nextId;
      name = input.name;
      code = input.code;
      credits = input.credits;
      facultyId = input.facultyId;
      semester = input.semester;
      branch = input.branch;
    };
    subjects.add(sub);
    nextId;
  };

  public func updateSubject(
    subjects : List.List<AcademicTypes.Subject>,
    id : Nat,
    input : AcademicTypes.SubjectInput,
  ) {
    subjects.mapInPlace(func(s) {
      if (s.id == id) {
        { s with
          name = input.name;
          code = input.code;
          credits = input.credits;
          facultyId = input.facultyId;
          semester = input.semester;
          branch = input.branch;
        }
      } else s
    });
  };

  // --- Classes ---
  public func listAllClasses(classes : List.List<AcademicTypes.Class>) : [AcademicTypes.Class] {
    classes.toArray();
  };

  public func getClassById(classes : List.List<AcademicTypes.Class>, id : Nat) : ?AcademicTypes.Class {
    classes.find(func(c) { c.id == id });
  };

  public func addClass(
    classes : List.List<AcademicTypes.Class>,
    nextId : Nat,
    input : AcademicTypes.ClassInput,
  ) : Nat {
    let cls : AcademicTypes.Class = {
      id = nextId;
      name = input.name;
      year = input.year;
      semester = input.semester;
      branch = input.branch;
      enrolledStudentIds = input.enrolledStudentIds;
      assignedFacultyIds = input.assignedFacultyIds;
      subjectIds = input.subjectIds;
    };
    classes.add(cls);
    nextId;
  };

  public func updateClass(
    classes : List.List<AcademicTypes.Class>,
    id : Nat,
    input : AcademicTypes.ClassInput,
  ) {
    classes.mapInPlace(func(c) {
      if (c.id == id) {
        { c with
          name = input.name;
          year = input.year;
          semester = input.semester;
          branch = input.branch;
          enrolledStudentIds = input.enrolledStudentIds;
          assignedFacultyIds = input.assignedFacultyIds;
          subjectIds = input.subjectIds;
        }
      } else c
    });
  };

  // Seed 8 subjects + 3 classes; returns (nextSubjectId, nextClassId)
  // faculty IDs: 1=Ramakrishna(DBMS,OS), 2=Lakshmi(DSA,Networks), 3=Murali(Math,Physics),
  //              4=Priya(Chemistry), 5=Suresh(English)
  public func seedSampleData(
    subjects : List.List<AcademicTypes.Subject>,
    classes : List.List<AcademicTypes.Class>,
    nextSubjectId : Nat,
    nextClassId : Nat,
  ) : (Nat, Nat) {
    // (name, code, credits, facultyId, semester, branch)
    let demoSubjects : [(Text, Text, Nat, Nat, Nat, Text)] = [
      ("Database Management Systems", "CS301", 4, 1, 3, "CSE"),
      ("Operating Systems",           "CS302", 4, 1, 3, "CSE"),
      ("Data Structures & Algorithms","CS201", 4, 2, 2, "CSE"),
      ("Computer Networks",           "CS401", 3, 2, 4, "CSE"),
      ("Engineering Mathematics",     "MA101", 4, 3, 1, "ECE"),
      ("Engineering Physics",         "PH101", 3, 3, 1, "ECE"),
      ("Engineering Chemistry",       "CH101", 3, 4, 1, "MECH"),
      ("Professional Communication",  "EN101", 2, 5, 1, "CSE"),
    ];
    var sid = nextSubjectId;
    for ((name, code, credits, fid, sem, branch) in demoSubjects.values()) {
      let sub : AcademicTypes.Subject = { id = sid; name; code; credits; facultyId = fid; semester = sem; branch };
      subjects.add(sub);
      sid += 1;
    };

    // Classes: CSE-A(id=1,students 1-5), CSE-B(id=2,students 6-10), ECE-A(id=3,students 11-20)
    let demoClasses : [(Text, Nat, Nat, Text, [Common.UserId], [Common.UserId], [Nat])] = [
      ("CSE-A", 3, 5, "CSE", [1,2,3,4,5,16,17],    [1,2,5], [1,2,3,4,8]),
      ("CSE-B", 3, 5, "CSE", [6,7,8,9,10],          [1,2,5], [1,2,3,4,8]),
      ("ECE-A", 3, 5, "ECE", [11,12,13,14,15,18,19,20], [3,4,5], [5,6,7,8]),
    ];
    var cid = nextClassId;
    for ((name, year, sem, branch, sids, fids, subjs) in demoClasses.values()) {
      let cls : AcademicTypes.Class = {
        id = cid; name; year; semester = sem; branch;
        enrolledStudentIds = sids;
        assignedFacultyIds = fids;
        subjectIds = subjs;
      };
      classes.add(cls);
      cid += 1;
    };
    (sid, cid);
  };
};
