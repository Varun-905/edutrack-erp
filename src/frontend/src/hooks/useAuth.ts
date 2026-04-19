import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import { UserRole } from "../types";
import type { UserProfile } from "../types";

export function useAuth() {
  const { loginStatus, login, clear, identity, isAuthenticated } =
    useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const profileQuery = useQuery<UserProfile | null>({
    queryKey: ["myProfile", isAuthenticated],
    queryFn: async () => {
      if (!actor || !isAuthenticated) return null;
      return actor.loginOrRegister();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });

  const profile = profileQuery.data ?? null;
  const role = profile?.role ?? null;

  return {
    loginStatus,
    login,
    logout: clear,
    identity,
    isLoggedIn: isAuthenticated,
    profile,
    role,
    isStudent: role === UserRole.student,
    isFaculty: role === UserRole.faculty,
    isAdmin: role === UserRole.admin,
    isLoading: actorFetching || profileQuery.isLoading,
  };
}
