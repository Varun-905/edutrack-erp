import type { Principal } from "@icp-sdk/core/principal";

export type Timestamp = bigint;
export type UserId = bigint;

export interface Some<T> {
  __kind__: "Some";
  value: T;
}
export interface None {
  __kind__: "None";
}
export type Option<T> = Some<T> | None;

export enum AttendanceStatus {
  present = "present",
  absent = "absent",
}

export enum EventType {
  social = "social",
  other = "other",
  academic = "academic",
  cultural = "cultural",
  sports = "sports",
}

export enum FeeStatus {
  pending = "pending",
  paid = "paid",
  overdue = "overdue",
  partial = "partial",
}

export enum UserRole {
  admin = "admin",
  faculty = "faculty",
  student = "student",
}

export interface UserProfile {
  linkedId?: UserId;
  name: string;
  role: UserRole;
  email: string;
}

export interface UserAccount {
  linkedId?: UserId;
  createdAt: Timestamp;
  role: UserRole;
  isActive: boolean;
  lastLogin: Timestamp;
  principalId: Principal;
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

export interface Subject {
  id: bigint;
  facultyId: UserId;
  branch: string;
  credits: bigint;
  semester: bigint;
  code: string;
  name: string;
}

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

export interface ChatMessage {
  id: bigint;
  userQuery: string;
  studentId: UserId;
  contextType: string;
  response: string;
  timestamp: Timestamp;
}
