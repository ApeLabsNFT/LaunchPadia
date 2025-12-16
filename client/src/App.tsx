import { Switch, Route, Redirect } from "wouter";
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

function AuthenticatedRouter() {
  const { data: brandProfile, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/brand-profile"],
  });

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const hasCompletedOnboarding = !!brandProfile;

  return (
    <Switch>
      <Route path="/">
        {hasCompletedOnboarding ? <Dashboard /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/dashboard">
        {hasCompletedOnboarding ? <Dashboard /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/brand-tone">
        {hasCompletedOnboarding ? <BrandTone /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/content-studio">
        {hasCompletedOnboarding ? <ContentStudio /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/planner">
        {hasCompletedOnboarding ? <Planner /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/leads">
        {hasCompletedOnboarding ? <Leads /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/insights">
        {hasCompletedOnboarding ? <Insights /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/settings">
        {hasCompletedOnboarding ? <Settings /> : <Redirect to="/onboarding" />}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route component={LandingPage} />
      </Switch>
    );
  }

  return <AuthenticatedRouter />;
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
