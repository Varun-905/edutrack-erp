import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AttendancePrediction,
  AttendanceRecord,
  CGPAReport,
  ChatMessage,
  Class,
  EventRecord,
  Faculty,
  FeeRecord,
  MarksRecord,
  Student,
  StudentAttendanceSummary,
  Subject,
} from "../types";

export function useStudentProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Student | null>({
    queryKey: ["studentProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyStudentProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFacultyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Faculty | null>({
    queryKey: ["facultyProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyFacultyProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAttendanceSummary() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StudentAttendanceSummary[]>({
    queryKey: ["attendanceSummary"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendanceSummary();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAttendancePredictions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendancePrediction[]>({
    queryKey: ["attendancePredictions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendancePredictions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyAttendance() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendanceRecord[]>({
    queryKey: ["myAttendance"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendance();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MarksRecord[]>({
    queryKey: ["marks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyMarks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCGPA(semester: bigint, academicYear: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CGPAReport | null>({
    queryKey: ["cgpa", semester.toString(), academicYear],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyCGPA(semester, academicYear);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFees() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FeeRecord[]>({
    queryKey: ["fees"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyFees();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<EventRecord[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpcomingEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<EventRecord[]>({
    queryKey: ["upcomingEvents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUpcomingEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useChatHistory(limit = 50) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ChatMessage[]>({
    queryKey: ["chatHistory", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyChatHistory(BigInt(limit));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMySubjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Subject[]>({
    queryKey: ["mySubjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySubjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListStudents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Student[]>({
    queryKey: ["students"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStudents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListFaculty() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Faculty[]>({
    queryKey: ["faculty"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaculty();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListSubjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Subject[]>({
    queryKey: ["subjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSubjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListClasses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Class[]>({
    queryKey: ["classes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAtRiskStudents(classId: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StudentAttendanceSummary[]>({
    queryKey: ["atRiskStudents", classId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAtRiskStudents(classId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSendChatMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (message: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.chatWithAI(message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatHistory"] });
    },
  });
}
