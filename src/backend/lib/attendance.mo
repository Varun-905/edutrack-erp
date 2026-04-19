import List "mo:core/List";
import Array "mo:core/Array";
import Float "mo:core/Float";
import Time "mo:core/Time";
import AttendanceTypes "../types/attendance";
import StudentTypes "../types/students";
import AcademicTypes "../types/academics";
import Common "../types/common";

module {
  // One day in nanoseconds
  let DAY_NS : Int = 86_400_000_000_000;

  public func markAttendance(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    nextId : Nat,
    facultyId : Common.UserId,
    input : AttendanceTypes.AttendanceInput,
    now : Common.Timestamp,
  ) : Nat {
    let r : AttendanceTypes.AttendanceRecord = {
      id = nextId;
      date = input.date;
      subjectId = input.subjectId;
      studentId = input.studentId;
      status = input.status;
      markedByFacultyId = facultyId;
      markedAt = now;
      classId = input.classId;
    };
    records.add(r);
    nextId;
  };

  public func markBulkAttendance(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    nextId : Nat,
    facultyId : Common.UserId,
    input : AttendanceTypes.BulkAttendanceInput,
    now : Common.Timestamp,
  ) : Nat {
    var id = nextId;
    for (entry in input.records.values()) {
      let r : AttendanceTypes.AttendanceRecord = {
        id;
        date = input.date;
        subjectId = input.subjectId;
        studentId = entry.studentId;
        status = entry.status;
        markedByFacultyId = facultyId;
        markedAt = now;
        classId = input.classId;
      };
      records.add(r);
      id += 1;
    };
    id;
  };

  public func getStudentAttendance(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    studentId : Common.UserId,
  ) : [AttendanceTypes.AttendanceRecord] {
    records.filter(func(r) { r.studentId == studentId }).toArray();
  };

  public func getSessionAttendance(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    subjectId : Nat,
    date : Common.Timestamp,
  ) : [AttendanceTypes.AttendanceRecord] {
    // Match same day (within 24h window)
    records.filter(func(r) {
      r.subjectId == subjectId and (r.date - date) >= -DAY_NS and (r.date - date) <= DAY_NS
    }).toArray();
  };

  public func computeStudentSummary(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    students : List.List<StudentTypes.Student>,
    subjects : List.List<AcademicTypes.Subject>,
    studentId : Common.UserId,
  ) : [AttendanceTypes.StudentAttendanceSummary] {
    let studentName = switch (students.find(func(s) { s.id == studentId })) {
      case (?s) s.name;
      case null "Unknown";
    };
    let studentRecords = records.filter(func(r) { r.studentId == studentId });
    // Collect unique subject IDs from student's records
    let subjectSet = List.empty<Nat>();
    for (r in studentRecords.values()) {
      if (subjectSet.find(func(sid) { sid == r.subjectId }) == null) {
        subjectSet.add(r.subjectId);
      };
    };
    subjectSet.map<Nat, AttendanceTypes.StudentAttendanceSummary>(func(subjectId) {
      let subjectName = switch (subjects.find(func(s) { s.id == subjectId })) {
        case (?s) s.name;
        case null "Unknown";
      };
      let subRecs = studentRecords.filter(func(r) { r.subjectId == subjectId });
      let total = subRecs.size();
      let attended = subRecs.filter(func(r) { r.status == #present }).size();
      let pct : Float = if (total == 0) 0.0 else attended.toFloat() / total.toFloat() * 100.0;
      {
        studentId;
        studentName;
        subjectId;
        subjectName;
        totalClasses = total;
        attendedClasses = attended;
        percentage = pct;
        isAtRisk = pct < 75.0;
      };
    }).toArray();
  };

  public func getAtRiskStudents(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    students : List.List<StudentTypes.Student>,
    subjects : List.List<AcademicTypes.Subject>,
    classId : Nat,
  ) : [AttendanceTypes.StudentAttendanceSummary] {
    let classStudents = students.filter(func(s) { s.classId == classId });
    let result = List.empty<AttendanceTypes.StudentAttendanceSummary>();
    for (student in classStudents.values()) {
      let summaries = computeStudentSummary(records, students, subjects, student.id);
      for (summary in summaries.values()) {
        if (summary.isAtRisk) {
          result.add(summary);
        };
      };
    };
    result.toArray();
  };

  // Seed attendance for 30 days back for students 1-20 across subjects 1-8
  // Realistic patterns: most students 80-95%, some at-risk 60-74%
  public func seedSampleData(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    nextId : Nat,
  ) : Nat {
    let now : Common.Timestamp = Time.now();
    var id = nextId;

    // subject -> (classId, facultyId, studentIds)
    let sessions : [(Nat, Nat, Nat, [Nat])] = [
      // (subjectId, classId, facultyId, studentIds)
      (1, 1, 1, [1,2,3,4,5,16,17]),
      (2, 1, 1, [1,2,3,4,5,16,17]),
      (3, 1, 2, [1,2,3,4,5,16,17]),
      (4, 2, 2, [6,7,8,9,10]),
      (1, 2, 1, [6,7,8,9,10]),
      (5, 3, 3, [11,12,13,14,15,18,19,20]),
      (6, 3, 3, [11,12,13,14,15,18,19,20]),
      (7, 3, 4, [11,12,13,14,15,18,19,20]),
      (8, 1, 5, [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]),
    ];

    // attendance rates per student: most ~85-95%, students 5,10,15 are at-risk ~65%
    let atRisk : [Nat] = [5, 10, 15];

    // Go back 30 working days (skip weekends naively by doing 42 calendar days)
    var dayOffset : Int = 0;
    var workDay = 0;
    while (workDay < 30) {
      dayOffset += 1;
      // Skip weekends (simulate: every 7th and 8th day are weekend)
      if (dayOffset % 7 != 0 and dayOffset % 7 != 6) {
        let sessionDate : Common.Timestamp = now - (dayOffset * DAY_NS);
        workDay += 1;
        for ((subjectId, classId, facultyId, studentIds) in sessions.values()) {
          for (studentId in studentIds.values()) {
            // Determine attendance: at-risk students miss ~35% classes; others miss ~10%
            let isAtRiskStudent = atRisk.any(func(x : Nat) : Bool { x == studentId });
            // Use a deterministic pseudo-random: (studentId + workDay + subjectId) % 10
            let hashVal = (studentId + workDay + subjectId) % 10;
            let status : AttendanceTypes.AttendanceStatus = if (isAtRiskStudent) {
              if (hashVal < 4) #absent else #present  // 40% absent
            } else {
              if (hashVal == 0) #absent else #present  // 10% absent
            };
            let r : AttendanceTypes.AttendanceRecord = {
              id;
              date = sessionDate;
              subjectId;
              studentId;
              status;
              markedByFacultyId = facultyId;
              markedAt = sessionDate;
              classId;
            };
            records.add(r);
            id += 1;
          };
        };
      };
    };
    id;
  };
};
