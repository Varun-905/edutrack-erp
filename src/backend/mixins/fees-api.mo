import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import FeeLib "../lib/fees";
import StudentLib "../lib/students";
import AuthLib "../lib/auth";
import FeeTypes "../types/fees";
import StudentTypes "../types/students";
import AuthTypes "../types/auth";
import Common "../types/common";

mixin (
  fees : List.List<FeeTypes.FeeRecord>,
  students : List.List<StudentTypes.Student>,
  accounts : Map.Map<Principal, AuthTypes.UserAccount>,
) {
  var nextFeeId : Nat = 101;  // 1-100 reserved for seeded demo data

  public query ({ caller }) func getMyFees() : async [FeeTypes.FeeRecord] {
    switch (StudentLib.getByPrincipal(students, caller)) {
      case null [];
      case (?s) FeeLib.getStudentFees(fees, s.id);
    };
  };

  public query ({ caller }) func getStudentFees(studentId : Common.UserId) : async [FeeTypes.FeeRecord] {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return [];
    FeeLib.getStudentFees(fees, studentId);
  };

  public query ({ caller }) func listAllFees() : async [FeeTypes.FeeRecord] {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return [];
    FeeLib.listAll(fees);
  };

  public shared ({ caller }) func addFee(input : FeeTypes.FeeInput) : async Nat {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return 0;
    let now = Time.now();
    let id = FeeLib.addFee(fees, nextFeeId, input, now);
    nextFeeId += 1;
    id;
  };

  public shared ({ caller }) func recordFeePayment(payment : FeeTypes.FeePaymentInput) : async () {
    if (not AuthLib.hasRole(accounts, caller, #admin)) return;
    FeeLib.recordPayment(fees, payment);
  };
};
