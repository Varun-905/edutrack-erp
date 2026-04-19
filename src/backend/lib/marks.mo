import List "mo:core/List";
import Float "mo:core/Float";
import MarksTypes "../types/marks";
import Common "../types/common";

module {
  // Grade scale: 90+=S, 80+=A, 70+=B, 60+=C, 50+=D, 40+=E, <40=F
  // GPA points: S=10, A=9, B=8, C=7, D=6, E=5, F=0
  func gradeFromTotal(total : Float) : (Text, Float) {
    if (total >= 90.0)      ("S", 10.0)
    else if (total >= 80.0) ("A", 9.0)
    else if (total >= 70.0) ("B", 8.0)
    else if (total >= 60.0) ("C", 7.0)
    else if (total >= 50.0) ("D", 6.0)
    else if (total >= 40.0) ("E", 5.0)
    else                    ("F", 0.0)
  };

  public func getStudentMarks(
    marks : List.List<MarksTypes.MarksRecord>,
    studentId : Common.UserId,
  ) : [MarksTypes.MarksRecord] {
    marks.filter(func(m) { m.studentId == studentId }).toArray();
  };

  public func getSubjectMarks(
    marks : List.List<MarksTypes.MarksRecord>,
    subjectId : Nat,
  ) : [MarksTypes.MarksRecord] {
    marks.filter(func(m) { m.subjectId == subjectId }).toArray();
  };

  public func upsertMarks(
    marks : List.List<MarksTypes.MarksRecord>,
    nextId : Nat,
    input : MarksTypes.MarksInput,
  ) : Nat {
    // internal 40%, external 60%
    let total = input.internalMarks * 0.4 + input.externalMarks * 0.6;
    let (grade, _) = gradeFromTotal(total);
    // Check if record exists for same student+subject+semester+academicYear
    let existingIdx = marks.findIndex(func(m) {
      m.studentId == input.studentId and
      m.subjectId == input.subjectId and
      m.semester == input.semester and
      m.academicYear == input.academicYear
    });
    switch (existingIdx) {
      case (?idx) {
        let existing = marks.at(idx);
        marks.put(idx, { existing with
          internalMarks = input.internalMarks;
          externalMarks = input.externalMarks;
          totalMarks = total;
          grade;
        });
        existing.id;
      };
      case null {
        let record : MarksTypes.MarksRecord = {
          id = nextId;
          studentId = input.studentId;
          subjectId = input.subjectId;
          internalMarks = input.internalMarks;
          externalMarks = input.externalMarks;
          totalMarks = total;
          grade;
          semester = input.semester;
          academicYear = input.academicYear;
        };
        marks.add(record);
        nextId;
      };
    };
  };

  public func computeCGPA(
    marks : List.List<MarksTypes.MarksRecord>,
    studentId : Common.UserId,
    studentName : Text,
    semester : Nat,
    academicYear : Text,
  ) : ?MarksTypes.CGPAReport {
    let studentMarks = marks.filter(func(m) {
      m.studentId == studentId and m.semester == semester and m.academicYear == academicYear
    });
    if (studentMarks.isEmpty()) return null;
    var totalGradePoints : Float = 0.0;
    var count : Float = 0.0;
    let subjectGrades = studentMarks.map<MarksTypes.MarksRecord, { subjectName : Text; grade : Text; marks : Float }>(func(m) {
      let (_, gp) = gradeFromTotal(m.totalMarks);
      totalGradePoints += gp;
      count += 1.0;
      { subjectName = "Subject " # debug_show(m.subjectId); grade = m.grade; marks = m.totalMarks }
    }).toArray();
    let cgpa = if (count == 0.0) 0.0 else totalGradePoints / count;
    ?{
      studentId;
      studentName;
      cgpa;
      semester;
      academicYear;
      subjectGrades;
    };
  };

  public func getClassCGPAReports(
    marks : List.List<MarksTypes.MarksRecord>,
    studentIds : [Common.UserId],
    semester : Nat,
    academicYear : Text,
  ) : [MarksTypes.CGPAReport] {
    let result = List.empty<MarksTypes.CGPAReport>();
    for (studentId in studentIds.values()) {
      switch (computeCGPA(marks, studentId, "Student " # debug_show(studentId), semester, academicYear)) {
        case (?report) result.add(report);
        case null {};
      };
    };
    result.toArray();
  };

  // Seed marks for 20 students across 8 subjects
  public func seedSampleData(marks : List.List<MarksTypes.MarksRecord>, nextId : Nat) : Nat {
    var id = nextId;
    // students 1-17 -> CSE subjects (1-4,8), students 11-20 -> ECE subjects (5-8)
    let studentSubjectMap : [(Nat, [Nat])] = [
      (1,  [1,2,3,8]), (2,  [1,2,3,8]), (3,  [1,2,3,8]), (4,  [1,2,3,8]),
      (5,  [1,2,3,8]), (6,  [1,4,8]),   (7,  [1,4,8]),   (8,  [1,4,8]),
      (9,  [1,4,8]),   (10, [1,4,8]),   (11, [5,6,7,8]), (12, [5,6,7,8]),
      (13, [5,6,7,8]), (14, [5,6,7,8]), (15, [5,6,7,8]), (16, [1,2,3,8]),
      (17, [1,2,3,8]), (18, [5,6,7,8]), (19, [7,8]),     (20, [7,8]),
    ];
    // Base internal/external scores per student (deterministic)
    for ((studentId, subjectIds) in studentSubjectMap.values()) {
      for (subjectId in subjectIds.values()) {
        // pseudo-random scores using student+subject
        let baseInternal : Float = 25.0 + ((studentId * 3 + subjectId * 7) % 15).toFloat();
        let baseExternal : Float = 45.0 + ((studentId * 5 + subjectId * 3) % 25).toFloat();
        let total = baseInternal * 0.4 + baseExternal * 0.6;
        let (grade, _) = gradeFromTotal(total);
        let record : MarksTypes.MarksRecord = {
          id;
          studentId;
          subjectId;
          internalMarks = baseInternal;
          externalMarks = baseExternal;
          totalMarks = total;
          grade;
          semester = 5;
          academicYear = "2024-2025";
        };
        marks.add(record);
        id += 1;
      };
    };
    id;
  };
};
