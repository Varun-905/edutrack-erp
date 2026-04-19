import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import StudentTypes "../types/students";
import Common "../types/common";

module {
  public func listAll(students : List.List<StudentTypes.Student>) : [StudentTypes.Student] {
    students.toArray();
  };

  public func getById(students : List.List<StudentTypes.Student>, id : Common.UserId) : ?StudentTypes.Student {
    students.find(func(s) { s.id == id });
  };

  public func getByPrincipal(students : List.List<StudentTypes.Student>, principalId : Principal) : ?StudentTypes.Student {
    students.find(func(s) { s.principalId == principalId });
  };

  public func getByClass(students : List.List<StudentTypes.Student>, classId : Nat) : [StudentTypes.Student] {
    students.filter(func(s) { s.classId == classId }).toArray();
  };

  public func add(
    students : List.List<StudentTypes.Student>,
    nextId : Nat,
    principalId : Principal,
    input : StudentTypes.StudentInput,
    createdAt : Common.Timestamp,
  ) : Common.UserId {
    let _ = createdAt;
    let student : StudentTypes.Student = {
      id = nextId;
      principalId;
      name = input.name;
      email = input.email;
      phone = input.phone;
      enrollmentDate = input.enrollmentDate;
      academicYear = input.academicYear;
      classId = input.classId;
      photoUrl = input.photoUrl;
      rollNumber = input.rollNumber;
      branch = input.branch;
    };
    students.add(student);
    nextId;
  };

  public func update(
    students : List.List<StudentTypes.Student>,
    id : Common.UserId,
    input : StudentTypes.StudentInput,
  ) {
    students.mapInPlace(func(s) {
      if (s.id == id) {
        { s with
          name = input.name;
          email = input.email;
          phone = input.phone;
          enrollmentDate = input.enrollmentDate;
          academicYear = input.academicYear;
          classId = input.classId;
          photoUrl = input.photoUrl;
          rollNumber = input.rollNumber;
          branch = input.branch;
        }
      } else s
    });
  };

  // Seed 20 demo students; returns new nextId
  public func seedSampleData(students : List.List<StudentTypes.Student>, nextId : Nat) : Nat {
    let now : Common.Timestamp = Time.now();
    let demoStudents : [(Text, Text, Text, Text, Text, Nat, Text)] = [
      ("Arjun Sharma",     "arjun.sharma@college.edu",   "+91-9876543210", "2022-2026", "CSE", 1, "21CSE001"),
      ("Priya Reddy",      "priya.reddy@college.edu",    "+91-9876543211", "2022-2026", "CSE", 1, "21CSE002"),
      ("Ravi Kumar",       "ravi.kumar@college.edu",     "+91-9876543212", "2022-2026", "CSE", 1, "21CSE003"),
      ("Sneha Patel",      "sneha.patel@college.edu",    "+91-9876543213", "2022-2026", "CSE", 1, "21CSE004"),
      ("Vikram Singh",     "vikram.singh@college.edu",   "+91-9876543214", "2022-2026", "CSE", 1, "21CSE005"),
      ("Ananya Das",       "ananya.das@college.edu",     "+91-9876543215", "2022-2026", "CSE", 2, "21CSE006"),
      ("Karthik Nair",     "karthik.nair@college.edu",   "+91-9876543216", "2022-2026", "CSE", 2, "21CSE007"),
      ("Deepika Menon",    "deepika.menon@college.edu",  "+91-9876543217", "2022-2026", "CSE", 2, "21CSE008"),
      ("Rahul Verma",      "rahul.verma@college.edu",    "+91-9876543218", "2022-2026", "CSE", 2, "21CSE009"),
      ("Pooja Iyer",       "pooja.iyer@college.edu",     "+91-9876543219", "2022-2026", "CSE", 2, "21CSE010"),
      ("Srinivas Rao",     "srinivas.rao@college.edu",   "+91-9876543220", "2022-2026", "ECE", 3, "21ECE001"),
      ("Lakshmi Devi",     "lakshmi.devi@college.edu",   "+91-9876543221", "2022-2026", "ECE", 3, "21ECE002"),
      ("Aditya Bose",      "aditya.bose@college.edu",    "+91-9876543222", "2022-2026", "ECE", 3, "21ECE003"),
      ("Meena Krishnan",   "meena.krishnan@college.edu", "+91-9876543223", "2022-2026", "ECE", 3, "21ECE004"),
      ("Suresh Pillai",    "suresh.pillai@college.edu",  "+91-9876543224", "2022-2026", "ECE", 3, "21ECE005"),
      ("Nisha Gupta",      "nisha.gupta@college.edu",    "+91-9876543225", "2023-2027", "CSE", 1, "22CSE001"),
      ("Aman Tiwari",      "aman.tiwari@college.edu",    "+91-9876543226", "2023-2027", "CSE", 1, "22CSE002"),
      ("Divya Sharma",     "divya.sharma@college.edu",   "+91-9876543227", "2023-2027", "MECH", 3, "22ME001"),
      ("Rajesh Yadav",     "rajesh.yadav@college.edu",   "+91-9876543228", "2023-2027", "MECH", 3, "22ME002"),
      ("Kavitha Reddy",    "kavitha.reddy@college.edu",  "+91-9876543229", "2023-2027", "MECH", 3, "22ME003"),
    ];
    var id = nextId;
    for ((name, email, phone, ayear, branch, classId, roll) in demoStudents.values()) {
      let s : StudentTypes.Student = {
        id;
        principalId = Principal.fromText("aaaaa-aa");
        name;
        email;
        phone;
        enrollmentDate = now;
        academicYear = ayear;
        classId;
        photoUrl = "";
        rollNumber = roll;
        branch;
      };
      students.add(s);
      id += 1;
    };
    id;
  };
};
