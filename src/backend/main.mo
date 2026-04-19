import Map "mo:core/Map";
import List "mo:core/List";
import AuthTypes "types/auth";
import StudentTypes "types/students";
import FacultyTypes "types/faculty";
import AcademicTypes "types/academics";
import AttendanceTypes "types/attendance";
import MarksTypes "types/marks";
import FeeTypes "types/fees";
import EventTypes "types/events";
import AITypes "types/ai";
import StudentLib "lib/students";
import FacultyLib "lib/faculty";
import AcademicLib "lib/academics";
import AttendanceLib "lib/attendance";
import MarksLib "lib/marks";
import FeeLib "lib/fees";
import EventLib "lib/events";
import AuthMixin "mixins/auth-api";
import StudentsMixin "mixins/students-api";
import FacultyMixin "mixins/faculty-api";
import AcademicsMixin "mixins/academics-api";
import AttendanceMixin "mixins/attendance-api";
import MarksMixin "mixins/marks-api";
import FeesMixin "mixins/fees-api";
import EventsMixin "mixins/events-api";
import AIMixin "mixins/ai-api";

actor {
  // --- Auth state ---
  let accounts = Map.empty<Principal, AuthTypes.UserAccount>();

  // --- Student state ---
  let students = List.empty<StudentTypes.Student>();

  // --- Faculty state ---
  let faculty = List.empty<FacultyTypes.Faculty>();

  // --- Academic state ---
  let subjects = List.empty<AcademicTypes.Subject>();
  let classes = List.empty<AcademicTypes.Class>();

  // --- Attendance state ---
  let attendanceRecords = List.empty<AttendanceTypes.AttendanceRecord>();

  // --- Marks state ---
  let marks = List.empty<MarksTypes.MarksRecord>();

  // --- Fees state ---
  let fees = List.empty<FeeTypes.FeeRecord>();

  // --- Events state ---
  let events = List.empty<EventTypes.EventRecord>();

  // --- AI state ---
  let chatHistory = List.empty<AITypes.ChatMessage>();

  // --- Seed tracking ---
  var seedDone : Bool = false;

  // --- Mixin inclusions ---
  include AuthMixin(accounts);
  include StudentsMixin(students, accounts);
  include FacultyMixin(faculty, accounts);
  include AcademicsMixin(subjects, classes, accounts, faculty);
  include AttendanceMixin(attendanceRecords, students, subjects, accounts, faculty);
  include MarksMixin(marks, students, subjects, accounts);
  include FeesMixin(fees, students, accounts);
  include EventsMixin(events, accounts);
  include AIMixin(chatHistory, attendanceRecords, students, subjects, accounts);

  // --- Public seed function for demo data initialization ---
  public shared func seedDemoData() : async () {
    if (seedDone) return;
    seedDone := true;
    let _ = StudentLib.seedSampleData(students, 1);
    let _ = FacultyLib.seedSampleData(faculty, 1);
    let _ = AcademicLib.seedSampleData(subjects, classes, 1, 1);
    let _ = AttendanceLib.seedSampleData(attendanceRecords, 1);
    let _ = MarksLib.seedSampleData(marks, 1);
    let _ = FeeLib.seedSampleData(fees, 1);
    let _ = EventLib.seedSampleData(events, 1);
  };
};
