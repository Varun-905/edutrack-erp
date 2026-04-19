import Common "common";

module {
  public type ChatMessage = {
    id : Nat;
    studentId : Common.UserId;
    userQuery : Text;
    response : Text;
    timestamp : Common.Timestamp;
    contextType : Text;  // "attendance", "marks", "general", "prediction"
  };

  public type AttendancePrediction = {
    studentId : Common.UserId;
    subjectId : Nat;
    subjectName : Text;
    currentAttended : Nat;
    currentTotal : Nat;
    currentPercentage : Float;
    classesNeededFor75 : Int;   // negative means can miss this many
    predictedPercentage : Float;
    recommendation : Text;
  };
};
