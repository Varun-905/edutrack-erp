var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { W as Subscribable, X as shallowEqualObjects, Y as hashKey, Z as getDefaultState, _ as notifyManager, $ as useQueryClient, r as reactExports, a0 as noop, a1 as shouldThrowError, l as useActor, a2 as useQuery, m as createActor } from "./index-DMYoSv5f.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function useStudentProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["studentProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyStudentProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useFacultyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["facultyProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyFacultyProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useAttendanceSummary() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["attendanceSummary"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendanceSummary();
    },
    enabled: !!actor && !isFetching
  });
}
function useAttendancePredictions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["attendancePredictions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendancePredictions();
    },
    enabled: !!actor && !isFetching
  });
}
function useMyAttendance() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myAttendance"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendance();
    },
    enabled: !!actor && !isFetching
  });
}
function useMarks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["marks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyMarks();
    },
    enabled: !!actor && !isFetching
  });
}
function useCGPA(semester, academicYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["cgpa", semester.toString(), academicYear],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyCGPA(semester, academicYear);
    },
    enabled: !!actor && !isFetching
  });
}
function useFees() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fees"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyFees();
    },
    enabled: !!actor && !isFetching
  });
}
function useEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEvents();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpcomingEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["upcomingEvents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUpcomingEvents();
    },
    enabled: !!actor && !isFetching
  });
}
function useChatHistory(limit = 50) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["chatHistory", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyChatHistory(BigInt(limit));
    },
    enabled: !!actor && !isFetching
  });
}
function useMySubjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mySubjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySubjects();
    },
    enabled: !!actor && !isFetching
  });
}
function useListStudents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStudents();
    },
    enabled: !!actor && !isFetching
  });
}
function useListFaculty() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["faculty"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaculty();
    },
    enabled: !!actor && !isFetching
  });
}
function useListSubjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["subjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSubjects();
    },
    enabled: !!actor && !isFetching
  });
}
function useListClasses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClasses();
    },
    enabled: !!actor && !isFetching
  });
}
function useAtRiskStudents(classId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["atRiskStudents", classId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAtRiskStudents(classId);
    },
    enabled: !!actor && !isFetching
  });
}
function useSendChatMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (message) => {
      if (!actor) throw new Error("Actor not available");
      return actor.chatWithAI(message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatHistory"] });
    }
  });
}
export {
  useAttendanceSummary as a,
  useCGPA as b,
  useFees as c,
  useUpcomingEvents as d,
  useMarks as e,
  useAttendancePredictions as f,
  useChatHistory as g,
  useSendChatMessage as h,
  useMyAttendance as i,
  useEvents as j,
  useFacultyProfile as k,
  useListStudents as l,
  useMySubjects as m,
  useAtRiskStudents as n,
  useListClasses as o,
  useListFaculty as p,
  useListSubjects as q,
  useStudentProfile as u
};
