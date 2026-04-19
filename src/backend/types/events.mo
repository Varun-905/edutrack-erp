import Common "common";

module {
  public type EventType = { #academic; #social; #sports; #cultural; #other };

  public type EventRecord = {
    id : Nat;
    title : Text;
    description : Text;
    date : Common.Timestamp;
    endDate : ?Common.Timestamp;
    location : Text;
    eventType : EventType;
    organizer : Text;
    targetAudience : Text;
    createdAt : Common.Timestamp;
    createdBy : Principal;
  };

  public type EventInput = {
    title : Text;
    description : Text;
    date : Common.Timestamp;
    endDate : ?Common.Timestamp;
    location : Text;
    eventType : EventType;
    organizer : Text;
    targetAudience : Text;
  };
};
