import Common "common";

module {
  public type FeeStatus = { #paid; #pending; #overdue; #partial };

  public type FeeRecord = {
    id : Nat;
    studentId : Common.UserId;
    totalAmount : Float;
    paidAmount : Float;
    dueAmount : Float;
    paymentDate : ?Common.Timestamp;
    dueDate : Common.Timestamp;
    status : FeeStatus;
    academicYear : Text;
    semester : Nat;
    description : Text;
  };

  public type FeeInput = {
    studentId : Common.UserId;
    totalAmount : Float;
    dueDate : Common.Timestamp;
    academicYear : Text;
    semester : Nat;
    description : Text;
  };

  public type FeePaymentInput = {
    feeId : Nat;
    amount : Float;
    paymentDate : Common.Timestamp;
  };
};
