import List "mo:core/List";
import Time "mo:core/Time";
import FeeTypes "../types/fees";
import Common "../types/common";

module {
  // One day in nanoseconds
  let DAY_NS : Int = 86_400_000_000_000;

  public func getStudentFees(
    fees : List.List<FeeTypes.FeeRecord>,
    studentId : Common.UserId,
  ) : [FeeTypes.FeeRecord] {
    fees.filter(func(f) { f.studentId == studentId }).toArray();
  };

  public func listAll(fees : List.List<FeeTypes.FeeRecord>) : [FeeTypes.FeeRecord] {
    fees.toArray();
  };

  public func addFee(
    fees : List.List<FeeTypes.FeeRecord>,
    nextId : Nat,
    input : FeeTypes.FeeInput,
    createdAt : Common.Timestamp,
  ) : Nat {
    let _ = createdAt;
    let record : FeeTypes.FeeRecord = {
      id = nextId;
      studentId = input.studentId;
      totalAmount = input.totalAmount;
      paidAmount = 0.0;
      dueAmount = input.totalAmount;
      paymentDate = null;
      dueDate = input.dueDate;
      status = #pending;
      academicYear = input.academicYear;
      semester = input.semester;
      description = input.description;
    };
    fees.add(record);
    nextId;
  };

  public func recordPayment(
    fees : List.List<FeeTypes.FeeRecord>,
    payment : FeeTypes.FeePaymentInput,
  ) {
    fees.mapInPlace(func(f) {
      if (f.id == payment.feeId) {
        let newPaid = f.paidAmount + payment.amount;
        let newDue = if (newPaid >= f.totalAmount) 0.0 else f.totalAmount - newPaid;
        let newStatus : FeeTypes.FeeStatus = if (newDue == 0.0) #paid
          else if (newPaid > 0.0) #partial
          else #pending;
        { f with
          paidAmount = newPaid;
          dueAmount = newDue;
          paymentDate = ?payment.paymentDate;
          status = newStatus;
        }
      } else f
    });
  };

  // Seed fee records for 20 students: mix of paid, pending, overdue, partial
  public func seedSampleData(fees : List.List<FeeTypes.FeeRecord>, nextId : Nat) : Nat {
    let now : Common.Timestamp = Time.now();
    var id = nextId;
    // (studentId, totalAmount, paidAmount, status, description, daysFromNow for due)
    let demoFees : [(Nat, Float, Float, FeeTypes.FeeStatus, Text, Int)] = [
      (1,  75000.0, 75000.0, #paid,    "Tuition Fee - Semester 5", -30),
      (2,  75000.0, 75000.0, #paid,    "Tuition Fee - Semester 5", -30),
      (3,  75000.0, 75000.0, #paid,    "Tuition Fee - Semester 5", -30),
      (4,  75000.0, 37500.0, #partial, "Tuition Fee - Semester 5", 15),
      (5,  75000.0, 0.0,     #overdue, "Tuition Fee - Semester 5", -10),
      (6,  75000.0, 75000.0, #paid,    "Tuition Fee - Semester 5", -30),
      (7,  75000.0, 0.0,     #pending, "Tuition Fee - Semester 5", 20),
      (8,  75000.0, 75000.0, #paid,    "Tuition Fee - Semester 5", -30),
      (9,  75000.0, 0.0,     #overdue, "Tuition Fee - Semester 5", -5),
      (10, 75000.0, 0.0,     #pending, "Tuition Fee - Semester 5", 30),
      (11, 70000.0, 70000.0, #paid,    "Tuition Fee - Semester 5", -20),
      (12, 70000.0, 70000.0, #paid,    "Tuition Fee - Semester 5", -20),
      (13, 70000.0, 35000.0, #partial, "Tuition Fee - Semester 5", 10),
      (14, 70000.0, 0.0,     #pending, "Tuition Fee - Semester 5", 25),
      (15, 70000.0, 0.0,     #overdue, "Tuition Fee - Semester 5", -15),
      (16, 75000.0, 75000.0, #paid,    "Tuition Fee - Semester 5", -30),
      (17, 75000.0, 0.0,     #pending, "Tuition Fee - Semester 5", 10),
      (18, 70000.0, 70000.0, #paid,    "Tuition Fee - Semester 5", -20),
      (19, 65000.0, 65000.0, #paid,    "Tuition Fee - Semester 5", -20),
      (20, 65000.0, 0.0,     #pending, "Tuition Fee - Semester 5", 20),
      // Transport fees
      (1,  15000.0, 15000.0, #paid,    "Transport Fee - Semester 5", -30),
      (2,  15000.0, 0.0,     #pending, "Transport Fee - Semester 5", 20),
      (3,  15000.0, 0.0,     #overdue, "Transport Fee - Semester 5", -5),
      // Exam fees
      (1,  5000.0, 5000.0, #paid,    "Exam Fee - Semester 5", -15),
      (5,  5000.0, 0.0,    #overdue, "Exam Fee - Semester 5", -10),
      (10, 5000.0, 0.0,    #pending, "Exam Fee - Semester 5", 30),
    ];
    for ((studentId, totalAmt, paidAmt, status, desc, daysOffset) in demoFees.values()) {
      let dueDate : Common.Timestamp = now + (daysOffset * DAY_NS);
      let dueAmt = totalAmt - paidAmt;
      let payDate : ?Common.Timestamp = if (paidAmt > 0.0) ?(now - (30 * DAY_NS)) else null;
      let record : FeeTypes.FeeRecord = {
        id;
        studentId;
        totalAmount = totalAmt;
        paidAmount = paidAmt;
        dueAmount = dueAmt;
        paymentDate = payDate;
        dueDate;
        status;
        academicYear = "2024-2025";
        semester = 5;
        description = desc;
      };
      fees.add(record);
      id += 1;
    };
    id;
  };
};
