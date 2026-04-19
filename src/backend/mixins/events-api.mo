import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import EventLib "../lib/events";
import AuthLib "../lib/auth";
import EventTypes "../types/events";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  events : List.List<EventTypes.EventRecord>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
) {
  var nextEventId : Nat = 11;  // 1-10 reserved for seeded demo data

  public query ({ caller }) func listEvents() : async [EventTypes.EventRecord] {
    EventLib.listAll(events);
  };

  public query ({ caller }) func getUpcomingEvents() : async [EventTypes.EventRecord] {
    let now = Time.now();
    EventLib.getUpcoming(events, now);
  };

  public shared ({ caller }) func addEvent(input : EventTypes.EventInput) : async Nat {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return 0;
    let now = Time.now();
    let id = EventLib.add(events, nextEventId, caller, input, now);
    nextEventId += 1;
    id;
  };

  public shared ({ caller }) func updateEvent(id : Nat, input : EventTypes.EventInput) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    EventLib.update(events, id, input);
  };

  public shared ({ caller }) func deleteEvent(id : Nat) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    EventLib.remove(events, id);
  };
};
