import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import AuthPage from "@/pages/auth";
import Dashboard from "@/pages/dashboard";
import Onboarding from "@/pages/onboarding";
import BrandTone from "@/pages/brand-tone";
import ContentStudio from "@/pages/content-studio";
import Planner from "@/pages/planner";
import Leads from "@/pages/leads";
import Insights from "@/pages/insights";
import Settings from "@/pages/settings";
import LandingPage from "@/pages/landing";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/login" component={AuthPage} />
      <Route path="/onboarding" component={Onboarding} />
      
      {/* Protected Routes (Mocked) */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/brand-tone" component={BrandTone} />
      <Route path="/content-studio" component={ContentStudio} />
      <Route path="/planner" component={Planner} />
      <Route path="/leads" component={Leads} />
      <Route path="/insights" component={Insights} />
      <Route path="/settings" component={Settings} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
