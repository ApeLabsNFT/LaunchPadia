import React, { useEffect } from "react";
import { useLocation, Redirect } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

type UserState = 0 | 1 | 2 | 3;

export function useUserState(): { state: UserState; isLoading: boolean } {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  
  const { data: brandProfile, isLoading: profileLoading } = useQuery<{ onboardingComplete?: boolean } | null>({
    queryKey: ["/api/brand-profile"],
    enabled: isAuthenticated,
  });

  const isLoading = authLoading || (isAuthenticated && profileLoading);

  if (isLoading) {
    return { state: 0, isLoading: true };
  }

  if (!isAuthenticated) {
    return { state: 0, isLoading: false };
  }

  if (!brandProfile) {
    return { state: 1, isLoading: false };
  }

  if (!brandProfile.onboardingComplete) {
    return { state: 2, isLoading: false };
  }

  return { state: 3, isLoading: false };
}

interface RouteGuardProps {
  children: React.ReactNode;
}

export function RouteGuard({ children }: RouteGuardProps) {
  const [location, navigate] = useLocation();
  const { state, isLoading } = useUserState();

  useEffect(() => {
    if (isLoading) return;

    const isAppRoute = location.startsWith("/app/");
    const isOnboardingRoute = location === "/onboarding";
    const isAuthRoute = location === "/login" || location === "/signup";

    if (state === 0) {
      if (isAppRoute || isOnboardingRoute) {
        navigate("/login", { replace: true });
      }
      return;
    }

    if (state === 1 || state === 2) {
      if (isAppRoute) {
        navigate("/onboarding", { replace: true });
      }
      if (isAuthRoute) {
        navigate("/onboarding", { replace: true });
      }
      return;
    }

    if (state === 3) {
      if (isOnboardingRoute || isAuthRoute) {
        navigate("/app/dashboard", { replace: true });
      }
      return;
    }
  }, [state, isLoading, location, navigate]);

  return <>{children}</>;
}

interface ProtectedRouteProps {
  component: React.ComponentType;
  requiresOnboarding?: boolean;
}

export function ProtectedRoute({ component: Component, requiresOnboarding = true }: ProtectedRouteProps) {
  const { state, isLoading } = useUserState();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (state === 0) {
    return <Redirect to="/login" replace />;
  }

  if (requiresOnboarding && state < 3) {
    return <Redirect to="/onboarding" replace />;
  }

  if (!requiresOnboarding && state === 0) {
    return <Redirect to="/login" replace />;
  }

  return <Component />;
}
