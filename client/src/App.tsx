import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sidebar } from "@/components/Sidebar";
import Dashboard from "@/pages/Dashboard";
import AllCases from "@/pages/AllCases";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/cases" component={AllCases} />
      
      {/* Placeholder pages for navigation items */}
      <Route path="/patients" component={() => <div className="p-8 text-xl text-slate-400">Patient Registry (Coming Soon)</div>} />
      <Route path="/analytics" component={() => <div className="p-8 text-xl text-slate-400">Advanced Analytics (Coming Soon)</div>} />
      <Route path="/settings" component={() => <div className="p-8 text-xl text-slate-400">System Settings (Coming Soon)</div>} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex min-h-screen bg-slate-50/50">
          <Sidebar />
          <main className="flex-1 overflow-y-auto h-screen">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
