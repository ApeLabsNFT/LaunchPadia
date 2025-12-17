import React from "react";
import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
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
import { RouteGuard, ProtectedRoute } from "@/components/RouteGuard";

function Router() {
  return (
    <RouteGuard>
      <Switch>
        {/* Public routes - always accessible */}
        <Route path="/" component={LandingPage} />
        <Route path="/login" component={AuthPage} />
        <Route path="/signup" component={AuthPage} />
        
        {/* Onboarding - requires auth but not completed onboarding */}
        <Route path="/onboarding">
          <ProtectedRoute component={Onboarding} requiresOnboarding={false} />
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
          <Redirect to="/app/dashboard" />
        </Route>
        <Route path="/content-studio">
          <Redirect to="/app/content-studio" />
        </Route>
        <Route path="/brand-tone">
          <Redirect to="/app/brand-tone" />
        </Route>
        <Route path="/planner">
          <Redirect to="/app/planner" />
        </Route>
        <Route path="/leads">
          <Redirect to="/app/lead-inbox" />
        </Route>
        <Route path="/insights">
          <Redirect to="/app/insights" />
        </Route>
        <Route path="/settings">
          <Redirect to="/app/settings" />
        </Route>
        
        <Route component={NotFound} />
      </Switch>
    </RouteGuard>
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
