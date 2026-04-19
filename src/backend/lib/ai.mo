import List "mo:core/List";
import Float "mo:core/Float";
import Int "mo:core/Int";
import Text "mo:core/Text";
import AITypes "../types/ai";
import AttendanceTypes "../types/attendance";
import Common "../types/common";

module {
  // Attendance prediction: solve (A+x)/(H+x) >= 0.75
  // x = (0.75*H - A) / (1 - 0.75) = (0.75*H - A) / 0.25
  // Negative x means student can miss (-x) classes
  public func predictAttendance(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    studentId : Common.UserId,
    subjectId : Nat,
    subjectName : Text,
  ) : AITypes.AttendancePrediction {
    let subjectRecords = records.filter(func(r) {
      r.studentId == studentId and r.subjectId == subjectId
    });
    let total = subjectRecords.size();
    let attended = subjectRecords.filter(func(r) { r.status == #present }).size();

    let totalF = total.toFloat();
    let attendedF = attended.toFloat();
    let pct = if (total == 0) 0.0 else attendedF / totalF * 100.0;

    // x = (0.75 * H - A) / 0.25
    let needed : Float = (0.75 * totalF - attendedF) / 0.25;
    let classesNeeded : Int = if (needed <= 0.0) {
      // can miss some: solve A/(H+|x|) = 0.75 => |x| = A/0.75 - H
      let canMiss = attendedF / 0.75 - totalF;
      Int.neg(canMiss.toInt());  // negative = can miss this many
    } else {
      needed.toInt() + 1  // ceiling
    };

    let recommendation = if (pct >= 90.0) {
      "Excellent attendance! You can miss up to " # debug_show(Int.abs(classesNeeded)) # " more classes and stay above 75%."
    } else if (pct >= 75.0) {
      "Good attendance. Try to maintain consistency."
    } else if (classesNeeded > 0) {
      "You need to attend " # debug_show(classesNeeded) # " consecutive classes to reach 75% in " # subjectName # "."
    } else {
      "Your attendance is critically low. Attend all remaining classes immediately."
    };

    // Predict end-of-semester assuming 90 total classes
    let remainingClasses : Float = 90.0 - totalF;
    let predictedAttended = attendedF + (remainingClasses * 0.85); // assume 85% future attendance
    let predicted = if (90.0 == 0.0) 0.0 else predictedAttended / 90.0 * 100.0;

    {
      studentId;
      subjectId;
      subjectName;
      currentAttended = attended;
      currentTotal = total;
      currentPercentage = pct;
      classesNeededFor75 = classesNeeded;
      predictedPercentage = predicted;
      recommendation;
    };
  };

  public func getAllPredictions(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    studentId : Common.UserId,
    subjects : [(Nat, Text)],
  ) : [AITypes.AttendancePrediction] {
    let result = List.empty<AITypes.AttendancePrediction>();
    for ((subjectId, subjectName) in subjects.values()) {
      result.add(predictAttendance(records, studentId, subjectId, subjectName));
    };
    result.toArray();
  };

  public func saveChatMessage(
    chatHistory : List.List<AITypes.ChatMessage>,
    nextId : Nat,
    studentId : Common.UserId,
    userQuery : Text,
    aiResponse : Text,
    contextType : Text,
    now : Common.Timestamp,
  ) : Nat {
    let msg : AITypes.ChatMessage = {
      id = nextId;
      studentId;
      userQuery;
      response = aiResponse;
      timestamp = now;
      contextType;
    };
    chatHistory.add(msg);
    nextId;
  };

  public func getChatHistory(
    chatHistory : List.List<AITypes.ChatMessage>,
    studentId : Common.UserId,
    limit : Nat,
  ) : [AITypes.ChatMessage] {
    let studentMessages = chatHistory.filter(func(m) { m.studentId == studentId });
    let total = studentMessages.size();
    if (total == 0) return [];
    let start = if (total > limit) total - limit else 0;
    studentMessages.sliceToArray(start, total);
  };

  public func buildGeminiContext(
    studentName : Text,
    predictions : [AITypes.AttendancePrediction],
    recentQuery : Text,
  ) : Text {
    var context = "Student: " # studentName # "\n";
    context #= "Attendance Status:\n";
    for (p in predictions.values()) {
      context #= "- " # p.subjectName # ": " # debug_show(p.currentAttended) # "/" # debug_show(p.currentTotal) # " (" # debug_show(p.currentPercentage) # "%)\n";
    };
    context #= "User query: " # recentQuery;
    context;
  };

  // Rule-based AI response engine
  public func generateRuleBasedResponse(
    userMessage : Text,
    studentName : Text,
    predictions : [AITypes.AttendancePrediction],
  ) : (Text, Text) {
    let lower = userMessage.toLower();

    // Eligibility check
    if (lower.contains(#text "eligible") or lower.contains(#text "eligible for exam")) {
      let atRisk = List.empty<AITypes.AttendancePrediction>();
      for (p in predictions.values()) {
        if (p.currentPercentage < 75.0) atRisk.add(p);
      };
      if (atRisk.isEmpty()) {
        return ("Hi " # studentName # "! 🎉 Great news — you are eligible to appear in all exams. Your attendance is above 75% in all subjects. Keep it up!", "attendance");
      } else {
        var msg = "Hi " # studentName # ", you are currently NOT eligible for exams in the following subjects:\n\n";
        for (p in atRisk.values()) {
          msg #= "• " # p.subjectName # " — " # debug_show(p.currentAttended) # "/" # debug_show(p.currentTotal) # " (" # debug_show(p.currentPercentage) # "%)\n";
          if (p.classesNeededFor75 > 0) {
            msg #= "  → Need to attend " # debug_show(p.classesNeededFor75) # " more classes to become eligible.\n";
          };
        };
        msg #= "\nPlease prioritize attendance in these subjects immediately.";
        return (msg, "attendance");
      };
    };

    // Attendance percentage query
    if (lower.contains(#text "attendance") and (lower.contains(#text "my") or lower.contains(#text "show") or lower.contains(#text "what"))) {
      if (predictions.size() == 0) {
        return ("No attendance records found yet. Please check back after classes begin.", "attendance");
      };
      var msg = "Here is your current attendance summary, " # studentName # ":\n\n";
      for (p in predictions.values()) {
        let emoji = if (p.currentPercentage >= 85.0) "✅" else if (p.currentPercentage >= 75.0) "⚠️" else "❌";
        msg #= emoji # " " # p.subjectName # ": " # debug_show(p.currentPercentage) # "%\n";
        msg #= "   (" # debug_show(p.currentAttended) # " attended / " # debug_show(p.currentTotal) # " total)\n";
      };
      return (msg, "attendance");
    };

    // Prediction query
    if (lower.contains(#text "predict") or lower.contains(#text "how many classes") or lower.contains(#text "need to attend")) {
      if (predictions.size() == 0) {
        return ("No attendance data available for prediction yet.", "prediction");
      };
      var msg = "Attendance Predictions for " # studentName # ":\n\n";
      for (p in predictions.values()) {
        msg #= "📊 " # p.subjectName # ":\n";
        msg #= "   Current: " # debug_show(p.currentPercentage) # "%\n";
        if (p.classesNeededFor75 > 0) {
          msg #= "   ⚠️ Need " # debug_show(p.classesNeededFor75) # " more classes to reach 75%\n";
        } else {
          msg #= "   ✅ Can miss " # debug_show(Int.abs(p.classesNeededFor75)) # " more classes\n";
        };
        msg #= "   " # p.recommendation # "\n\n";
      };
      return (msg, "prediction");
    };

    // Improvement suggestions
    if (lower.contains(#text "improve") or lower.contains(#text "suggestion") or lower.contains(#text "tips") or lower.contains(#text "help")) {
      let tips = "Here are personalized improvement tips for " # studentName # ":\n\n" #
        "📚 Academic Improvement Plan:\n" #
        "1. Set a daily study routine of at least 2-3 hours\n" #
        "2. Review class notes within 24 hours of the lecture\n" #
        "3. Form study groups with classmates for difficult subjects\n" #
        "4. Practice previous year question papers regularly\n" #
        "5. Attend all extra classes and lab sessions\n\n" #
        "⏰ Attendance Strategy:\n" #
        "1. Mark all class schedules in your phone calendar\n" #
        "2. Sit in the front rows to stay engaged\n" #
        "3. Inform faculty in advance if you must miss a class\n" #
        "4. Track your attendance weekly to avoid surprises\n\n" #
        "💡 Use the Attendance Prediction tool to always know how many classes you can safely miss!";
      return (tips, "general");
    };

    // Subject-specific query
    if (lower.contains(#text "dbms") or lower.contains(#text "database")) {
      return ("For DBMS, focus on: ER diagrams, normalization (1NF-3NF/BCNF), SQL queries (joins, subqueries), transaction management (ACID), and indexing. Practice SQL on platforms like HackerRank. Make sure your attendance meets the 75% requirement!", "general");
    };

    if (lower.contains(#text "os") or lower.contains(#text "operating system")) {
      return ("For Operating Systems, key topics include: process scheduling algorithms (FCFS, SJF, Round Robin), deadlock detection & prevention, memory management (paging, segmentation), file systems, and I/O management. Draw diagrams for scheduling algorithms to master them!", "general");
    };

    if (lower.contains(#text "dsa") or lower.contains(#text "data structure")) {
      return ("For DSA, master: arrays, linked lists, stacks, queues, trees (BST, AVL), graphs (BFS/DFS), sorting algorithms (Quick, Merge, Heap), and dynamic programming. Practice on LeetCode or HackerRank daily — aim for at least 2-3 problems per day!", "general");
    };

    if (lower.contains(#text "network") or lower.contains(#text "cn")) {
      return ("For Computer Networks, key areas: OSI and TCP/IP models, IP addressing and subnetting, routing protocols (RIP, OSPF, BGP), TCP vs UDP, DNS, HTTP/HTTPS, and network security basics. Draw the OSI model layers and their functions for quick revision!", "general");
    };

    // Marks/CGPA query
    if (lower.contains(#text "cgpa") or lower.contains(#text "marks") or lower.contains(#text "grade")) {
      return ("Your CGPA is calculated using: Internal Marks (40%) + External Marks (60%) = Total. Grade Scale: 90+=S(10), 80+=A(9), 70+=B(8), 60+=C(7), 50+=D(6), 40+=E(5), <40=F(0). CGPA = Average of all grade points. Use the Marks section in your dashboard to view detailed subject-wise analysis.", "general");
    };

    // Fee query
    if (lower.contains(#text "fee") or lower.contains(#text "payment") or lower.contains(#text "due")) {
      return ("For fee-related queries, please check the Fee Details section in your dashboard. You can view your payment status, due dates, and pending amounts there. If you have payment issues, contact the Finance Office (Room 101, Admin Block).", "general");
    };

    // Greeting
    if (lower.contains(#text "hello") or lower.contains(#text "hi") or lower.contains(#text "hey")) {
      return ("Hello " # studentName # "! 👋 I'm your AI Academic Assistant. I can help you with:\n\n" #
        "• 📊 Attendance status and eligibility\n" #
        "• 🔮 Attendance predictions (how many classes you need)\n" #
        "• 📚 Study tips and improvement plans\n" #
        "• 📝 Subject-specific guidance (DBMS, OS, DSA, Networks)\n" #
        "• 💰 Fee and exam information\n\n" #
        "What would you like to know today?", "general");
    };

    // Default response
    ("I understand you're asking about \"" # userMessage # "\". As your AI Academic Assistant, I can help with attendance queries, eligibility checks, attendance predictions, study tips, and subject guidance.\n\nTry asking:\n• \"What is my attendance?\"\n• \"Am I eligible for exams?\"\n• \"How many classes do I need to attend?\"\n• \"Give me study tips for DBMS\"", "general");
  };
};
