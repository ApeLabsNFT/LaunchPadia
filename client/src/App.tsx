import React, { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Onboarding from "@/pages/onboarding";
import BrandTone from "@/pages/brand-tone";
import ContentStudio from "@/pages/content-studio";
import Planner from "@/pages/planner";
import Leads from "@/pages/leads";
import Insights from "@/pages/insights";
import Settings from "@/pages/settings";
import LandingPage from "@/pages/landing";
import AuthPage from "@/pages/auth";
import IdeasPage from "@/pages/ideas";

function ProtectedRoute({ component: Component, isOnboarding = false }: { component: React.ComponentType; isOnboarding?: boolean }) {
  const { isAuthenticated, isLoading } = useAuth();
  const [, navigate] = useLocation();
  const { data: brandProfile, isLoading: profileLoading } = useQuery<{ onboardingComplete?: boolean } | null>({
    queryKey: ["/api/brand-profile"],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isLoading, isAuthenticated, navigate]);

  useEffect(() => {
    const hasCompletedOnboarding = brandProfile?.onboardingComplete === true;
    if (!isLoading && !profileLoading && isAuthenticated && !hasCompletedOnboarding && !isOnboarding) {
      navigate("/onboarding", { replace: true });
    }
  }, [isLoading, profileLoading, isAuthenticated, brandProfile, isOnboarding, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const hasCompletedOnboarding = brandProfile?.onboardingComplete === true;
  if (!hasCompletedOnboarding && !isOnboarding) {
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={LandingPage} />
      <Route path="/login" component={AuthPage} />
      <Route path="/signup" component={AuthPage} />
      
      {/* Onboarding - protected but before full app access */}
      <Route path="/onboarding">
        <ProtectedRoute component={Onboarding} isOnboarding={true} />
      </Route>
      
      {/* Protected app routes - require authentication + completed onboarding */}
      <Route path="/app/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/app/brand-tone">
        <ProtectedRoute component={BrandTone} />
      </Route>
      <Route path="/app/content-studio">
        <ProtectedRoute component={ContentStudio} />
      </Route>
      <Route path="/app/ideas">
        <ProtectedRoute component={IdeasPage} />
      </Route>
      <Route path="/app/planner">
        <ProtectedRoute component={Planner} />
      </Route>
      <Route path="/app/lead-inbox">
        <ProtectedRoute component={Leads} />
      </Route>
      <Route path="/app/insights">
        <ProtectedRoute component={Insights} />
      </Route>
      <Route path="/app/settings">
        <ProtectedRoute component={Settings} />
      </Route>
      
      {/* Legacy routes - redirect to new paths */}
      <Route path="/dashboard">
        {() => { window.location.href = "/app/dashboard"; return null; }}
      </Route>
      <Route path="/content-studio">
        {() => { window.location.href = "/app/content-studio"; return null; }}
      </Route>
      <Route path="/brand-tone">
        {() => { window.location.href = "/app/brand-tone"; return null; }}
      </Route>
      <Route path="/planner">
        {() => { window.location.href = "/app/planner"; return null; }}
      </Route>
      <Route path="/leads">
        {() => { window.location.href = "/app/lead-inbox"; return null; }}
      </Route>
      <Route path="/insights">
        {() => { window.location.href = "/app/insights"; return null; }}
      </Route>
      <Route path="/settings">
        {() => { window.location.href = "/app/settings"; return null; }}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
