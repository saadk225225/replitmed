import { useClinicalStats, useRules, useCases } from "@/hooks/use-clinical";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { CaseDetailsModal } from "@/components/CaseDetailsModal";
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Activity, 
  ArrowRight,
  Search,
  SlidersHorizontal,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: stats } = useClinicalStats();
  const { data: rules } = useRules();
  const { data: recentCases } = useCases();
  
  const [selectedCaseId, setSelectedCaseId] = useState<number | null>(null);

  // Take first 5 cases for the widget
  const widgetCases = recentCases?.slice(0, 5) || [];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-display">Clinical Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of real-time clinical alerts and case statuses.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative hidden md:block">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search cases..." 
               className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm w-64"
             />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Critical Alerts" 
          value={stats?.critical ?? 0} 
          icon={<AlertCircle className="w-6 h-6 text-red-500" />} 
          variant="critical"
          trend="+2"
          trendUp={false} // false means bad (red)
        />
        <MetricCard 
          title="Open Cases" 
          value={stats?.totalOpen ?? 0} 
          icon={<Activity className="w-6 h-6 text-blue-500" />} 
          variant="default"
        />
        <MetricCard 
          title="In Progress" 
          value={stats?.inProgress ?? 0} 
          icon={<Clock className="w-6 h-6 text-amber-500" />} 
          variant="warning"
        />
        <MetricCard 
          title="Resolved Today" 
          value={stats?.resolved ?? 0} 
          icon={<CheckCircle2 className="w-6 h-6 text-green-500" />} 
          variant="success"
          trend="+12%"
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Recent Cases Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-display text-slate-800">Recent Priority Cases</h2>
            <Link href="/cases" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
              View All Cases <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-medium uppercase text-xs border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Case #</th>
                    <th className="px-6 py-4">Rule Triggered</th>
                    <th className="px-6 py-4">Severity</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Age</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {widgetCases.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                        No active cases found.
                      </td>
                    </tr>
                  ) : (
                    widgetCases.map((c) => (
                      <tr 
                        key={c.id} 
                        onClick={() => setSelectedCaseId(c.id)}
                        className="group hover:bg-slate-50/80 transition-colors cursor-pointer"
                      >
                        <td className="px-6 py-4 font-mono font-medium text-slate-700 group-hover:text-primary transition-colors">
                          {c.caseNumber}
                        </td>
                        <td className="px-6 py-4 text-slate-600 font-medium">
                          {c.rule.name}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge type={c.severity as any} kind="severity" />
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge type={c.status as any} />
                        </td>
                        <td className="px-6 py-4 text-right text-slate-400 font-mono text-xs">
                          {formatDistanceToNow(new Date(c.openedAt), { addSuffix: false })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar: Rules Breakdown */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold font-display text-slate-800">Alert Rules</h2>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            {rules?.map((rule) => (
              <div key={rule.id} className="flex items-center justify-between group p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-default">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    rule.severity === 'critical' ? 'bg-red-500' :
                    rule.severity === 'high' ? 'bg-orange-500' :
                    'bg-slate-300'
                  }`} />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">{rule.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-600 min-w-[2rem] text-center">
                    {rule.count}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
                </div>
              </div>
            ))}
            
            {(!rules || rules.length === 0) && (
               <p className="text-sm text-slate-400 text-center py-4">No rule data available.</p>
            )}
          </div>

          {/* Quick Action Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
            <h3 className="text-lg font-bold font-display mb-2 relative z-10">Weekly Report</h3>
            <p className="text-slate-400 text-sm mb-4 relative z-10">Generate the weekly clinical safety summary report.</p>
            <button className="w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-sm font-medium transition-all relative z-10 backdrop-blur-sm">
              Generate Report
            </button>
          </div>
        </div>
      </div>

      <CaseDetailsModal 
        caseId={selectedCaseId} 
        open={!!selectedCaseId} 
        onOpenChange={(open) => !open && setSelectedCaseId(null)} 
      />
    </div>
  );
}
