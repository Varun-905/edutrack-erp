import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Class {
    id: bigint;
    branch: string;
    semester: bigint;
    name: string;
    year: bigint;
    subjectIds: Array<bigint>;
    assignedFacultyIds: Array<UserId>;
    enrolledStudentIds: Array<UserId>;
}
export type Timestamp = bigint;
export interface StudentInput {
    branch: string;
    name: string;
    photoUrl: string;
    classId: bigint;
    email: string;
    academicYear: string;
    rollNumber: string;
    enrollmentDate: Timestamp;
    phone: string;
}
export interface UserAccount {
    linkedId?: UserId;
    createdAt: Timestamp;
    role: UserRole;
    isActive: boolean;
    lastLogin: Timestamp;
    principalId: Principal;
}
export interface Faculty {
    id: UserId;
    subjectExpertise: Array<string>;
    joinDate: Timestamp;
    name: string;
    designation: string;
    assignedClassIds: Array<bigint>;
    email: string;
    phone: string;
    department: string;
    principalId: Principal;
}
export interface BulkAttendanceInput {
    records: Array<{
        status: AttendanceStatus;
        studentId: UserId;
    }>;
    date: Timestamp;
    classId: bigint;
    subjectId: bigint;
}
export interface EventRecord {
    id: bigint;
    organizer: string;
    title: string;
    endDate?: Timestamp;
    date: Timestamp;
    createdAt: Timestamp;
    createdBy: Principal;
    description: string;
    targetAudience: string;
    location: string;
    eventType: EventType;
}
export interface MarksInput {
    studentId: UserId;
    semester: bigint;
    internalMarks: number;
    academicYear: string;
    subjectId: bigint;
    externalMarks: number;
}
export interface FeeRecord {
    id: bigint;
    status: FeeStatus;
    studentId: UserId;
    semester: bigint;
    dueDate: Timestamp;
    description: string;
    academicYear: string;
    totalAmount: number;
    paymentDate?: Timestamp;
    paidAmount: number;
    dueAmount: number;
}
export interface AttendancePrediction {
    predictedPercentage: number;
    studentId: UserId;
    currentAttended: bigint;
    subjectName: string;
    currentTotal: bigint;
    subjectId: bigint;
    currentPercentage: number;
    recommendation: string;
    classesNeededFor75: bigint;
}
export interface MarksRecord {
    id: bigint;
    totalMarks: number;
    studentId: UserId;
    semester: bigint;
    internalMarks: number;
    academicYear: string;
    grade: string;
    subjectId: bigint;
    externalMarks: number;
}
export interface ChatMessage {
    id: bigint;
    userQuery: string;
    studentId: UserId;
    contextType: string;
    response: string;
    timestamp: Timestamp;
}
export interface AttendanceRecord {
    id: bigint;
    status: AttendanceStatus;
    studentId: UserId;
    date: Timestamp;
    classId: bigint;
    markedAt: Timestamp;
    subjectId: bigint;
    markedByFacultyId: UserId;
}
export interface Subject {
    id: bigint;
    facultyId: UserId;
    branch: string;
    credits: bigint;
    semester: bigint;
    code: string;
    name: string;
}
export interface Student {
    id: UserId;
    branch: string;
    name: string;
    photoUrl: string;
    classId: bigint;
    email: string;
    academicYear: string;
    rollNumber: string;
    enrollmentDate: Timestamp;
    phone: string;
    principalId: Principal;
}
export interface ClassInput {
    branch: string;
    semester: bigint;
    name: string;
    year: bigint;
    subjectIds: Array<bigint>;
    assignedFacultyIds: Array<UserId>;
    enrolledStudentIds: Array<UserId>;
}
export interface FeeInput {
    studentId: UserId;
    semester: bigint;
    dueDate: Timestamp;
    description: string;
    academicYear: string;
    totalAmount: number;
}
export interface CGPAReport {
    studentId: UserId;
    semester: bigint;
    studentName: string;
    cgpa: number;
    academicYear: string;
    subjectGrades: Array<{
        marks: number;
        subjectName: string;
        grade: string;
    }>;
}
export interface SubjectInput {
    facultyId: UserId;
    branch: string;
    credits: bigint;
    semester: bigint;
    code: string;
    name: string;
}
export type UserId = bigint;
export interface EventInput {
    organizer: string;
    title: string;
    endDate?: Timestamp;
    date: Timestamp;
    description: string;
    targetAudience: string;
    location: string;
    eventType: EventType;
}
export interface AttendanceInput {
    status: AttendanceStatus;
    studentId: UserId;
    date: Timestamp;
    classId: bigint;
    subjectId: bigint;
}
export interface StudentAttendanceSummary {
    totalClasses: bigint;
    studentId: UserId;
    isAtRisk: boolean;
    studentName: string;
    subjectName: string;
    attendedClasses: bigint;
    subjectId: bigint;
    percentage: number;
}
export interface FacultyInput {
    subjectExpertise: Array<string>;
    joinDate: Timestamp;
    name: string;
    designation: string;
    assignedClassIds: Array<bigint>;
    email: string;
    phone: string;
    department: string;
}
export interface FeePaymentInput {
    paymentDate: Timestamp;
    amount: number;
    feeId: bigint;
}
export interface UserProfile {
    linkedId?: UserId;
    name: string;
    role: UserRole;
    email: string;
}
export enum AttendanceStatus {
    present = "present",
    absent = "absent"
}
export enum EventType {
    social = "social",
    other = "other",
    academic = "academic",
    cultural = "cultural",
    sports = "sports"
}
export enum FeeStatus {
    pending = "pending",
    paid = "paid",
    overdue = "overdue",
    partial = "partial"
}
export enum UserRole {
    admin = "admin",
    faculty = "faculty",
    student = "student"
}
export interface backendInterface {
    addClass(input: ClassInput): Promise<bigint>;
    addEvent(input: EventInput): Promise<bigint>;
    addFaculty(principalId: Principal, input: FacultyInput): Promise<UserId>;
    addFee(input: FeeInput): Promise<bigint>;
    addStudent(principalId: Principal, input: StudentInput): Promise<UserId>;
    addSubject(input: SubjectInput): Promise<bigint>;
    assignUserRole(targetPrincipal: Principal, role: UserRole, linkedId: UserId | null): Promise<void>;
    chatWithAI(userMessage: string): Promise<string>;
    deleteEvent(id: bigint): Promise<void>;
    getAtRiskStudents(classId: bigint): Promise<Array<StudentAttendanceSummary>>;
    getAttendanceTrend(studentId: UserId): Promise<Array<AttendanceRecord>>;
    getClass(id: bigint): Promise<Class | null>;
    getClassCGPAReports(classId: bigint, semester: bigint, academicYear: string): Promise<Array<CGPAReport>>;
    getFaculty(id: UserId): Promise<Faculty | null>;
    getMyAttendance(): Promise<Array<AttendanceRecord>>;
    getMyAttendancePredictions(): Promise<Array<AttendancePrediction>>;
    getMyAttendanceSummary(): Promise<Array<StudentAttendanceSummary>>;
    getMyCGPA(semester: bigint, academicYear: string): Promise<CGPAReport | null>;
    getMyChatHistory(limit: bigint): Promise<Array<ChatMessage>>;
    getMyFacultyProfile(): Promise<Faculty | null>;
    getMyFees(): Promise<Array<FeeRecord>>;
    getMyMarks(): Promise<Array<MarksRecord>>;
    getMyProfile(): Promise<UserProfile | null>;
    getMyStudentProfile(): Promise<Student | null>;
    getMySubjects(): Promise<Array<Subject>>;
    getSessionAttendance(subjectId: bigint, date: Timestamp): Promise<Array<AttendanceRecord>>;
    getStudent(id: UserId): Promise<Student | null>;
    getStudentAttendanceSummary(studentId: UserId): Promise<Array<StudentAttendanceSummary>>;
    getStudentCGPA(studentId: UserId, semester: bigint, academicYear: string): Promise<CGPAReport | null>;
    getStudentFees(studentId: UserId): Promise<Array<FeeRecord>>;
    getStudentMarks(studentId: UserId): Promise<Array<MarksRecord>>;
    getStudentsByClass(classId: bigint): Promise<Array<Student>>;
    getSubject(id: bigint): Promise<Subject | null>;
    getSubjectMarks(subjectId: bigint): Promise<Array<MarksRecord>>;
    getSubjectPrediction(subjectId: bigint): Promise<AttendancePrediction | null>;
    getUpcomingEvents(): Promise<Array<EventRecord>>;
    listAccounts(): Promise<Array<UserAccount>>;
    listAllFees(): Promise<Array<FeeRecord>>;
    listClasses(): Promise<Array<Class>>;
    listEvents(): Promise<Array<EventRecord>>;
    listFaculty(): Promise<Array<Faculty>>;
    listStudents(): Promise<Array<Student>>;
    listSubjects(): Promise<Array<Subject>>;
    loginOrRegister(): Promise<UserProfile>;
    markAttendance(input: AttendanceInput): Promise<bigint>;
    markBulkAttendance(input: BulkAttendanceInput): Promise<void>;
    recordFeePayment(payment: FeePaymentInput): Promise<void>;
    seedDemoData(): Promise<void>;
    setGeminiApiKey(key: string): Promise<void>;
    updateClass(id: bigint, input: ClassInput): Promise<void>;
    updateEvent(id: bigint, input: EventInput): Promise<void>;
    updateFaculty(id: UserId, input: FacultyInput): Promise<void>;
    updateStudent(id: UserId, input: StudentInput): Promise<void>;
    updateSubject(id: bigint, input: SubjectInput): Promise<void>;
    upsertMarks(input: MarksInput): Promise<bigint>;
}
