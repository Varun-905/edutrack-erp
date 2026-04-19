import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import EventTypes "../types/events";
import Common "../types/common";

module {
  let DAY_NS : Int = 86_400_000_000_000;

  public func listAll(events : List.List<EventTypes.EventRecord>) : [EventTypes.EventRecord] {
    events.toArray();
  };

  public func getUpcoming(
    events : List.List<EventTypes.EventRecord>,
    now : Common.Timestamp,
  ) : [EventTypes.EventRecord] {
    events.filter(func(e) { e.date >= now }).toArray();
  };

  public func add(
    events : List.List<EventTypes.EventRecord>,
    nextId : Nat,
    creator : Principal,
    input : EventTypes.EventInput,
    now : Common.Timestamp,
  ) : Nat {
    let record : EventTypes.EventRecord = {
      id = nextId;
      title = input.title;
      description = input.description;
      date = input.date;
      endDate = input.endDate;
      location = input.location;
      eventType = input.eventType;
      organizer = input.organizer;
      targetAudience = input.targetAudience;
      createdAt = now;
      createdBy = creator;
    };
    events.add(record);
    nextId;
  };

  public func update(
    events : List.List<EventTypes.EventRecord>,
    id : Nat,
    input : EventTypes.EventInput,
  ) {
    events.mapInPlace(func(e) {
      if (e.id == id) {
        { e with
          title = input.title;
          description = input.description;
          date = input.date;
          endDate = input.endDate;
          location = input.location;
          eventType = input.eventType;
          organizer = input.organizer;
          targetAudience = input.targetAudience;
        }
      } else e
    });
  };

  public func remove(events : List.List<EventTypes.EventRecord>, id : Nat) {
    let filtered = events.filter(func(e) { e.id != id });
    events.clear();
    events.append(filtered);
  };

  // Seed 7 sample events
  public func seedSampleData(events : List.List<EventTypes.EventRecord>, nextId : Nat) : Nat {
    let now : Common.Timestamp = Time.now();
    var id = nextId;
    let demoEvents : [(Text, Text, EventTypes.EventType, Text, Text, Int)] = [
      ("Mid-Term Examinations",
       "Semester 5 mid-term examinations for all branches. Students must carry their hall tickets.",
       #academic, "Main Examination Hall", "All Students", 7),
      ("National Sports Day",
       "Annual sports day featuring track events, football, cricket, and badminton tournaments.",
       #sports, "College Sports Ground", "All Students & Faculty", 14),
      ("Technical Symposium - TechFest 2025",
       "Annual technical symposium with paper presentations, project expo, hackathon and coding contests.",
       #academic, "CSE Department", "CSE & ECE Students", 21),
      ("Cultural Night - Tarang 2025",
       "Annual cultural extravaganza featuring dance, music, drama and fashion show performances.",
       #cultural, "College Auditorium", "All Students", 28),
      ("Industry Expert Talk: AI & Machine Learning",
       "Guest lecture by Dr. Venkat Rao, Senior Data Scientist at TCS. Topic: Practical AI Applications.",
       #academic, "Seminar Hall 1", "CSE Students", 5),
      ("Blood Donation Camp",
       "Voluntary blood donation camp organized in association with Red Cross Society.",
       #social, "College Health Centre", "All Students & Staff", 10),
      ("End-Semester Examination Schedule Release",
       "Official release of end-semester examination timetable for all semesters and branches.",
       #academic, "College Notice Board & Website", "All Students", 35),
    ];
    for ((title, desc, evType, location, audience, daysFromNow) in demoEvents.values()) {
      let eventDate : Common.Timestamp = now + (daysFromNow * DAY_NS);
      let record : EventTypes.EventRecord = {
        id;
        title;
        description = desc;
        date = eventDate;
        endDate = ?(eventDate + DAY_NS);
        location;
        eventType = evType;
        organizer = "College Administration";
        targetAudience = audience;
        createdAt = now;
        createdBy = Principal.fromText("aaaaa-aa");
      };
      events.add(record);
      id += 1;
    };
    id;
  };
};
