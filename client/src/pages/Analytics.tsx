import { useClinicalStats, useRules } from "@/hooks/use-clinical";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Activity, AlertTriangle, CheckCircle, Clock } from "lucide-react";

const COLORS = {
  critical: "hsl(var(--destructive))",
  high: "#f97316", // orange-500
  medium: "#eab308", // yellow-500
  low: "#22c55e", // green-500
};

export default function Analytics() {
  const { data: stats, isLoading: statsLoading } = useClinicalStats();
  const { data: rules, isLoading: rulesLoading } = useRules();

  const isLoading = statsLoading || rulesLoading;

  // Prepare data for Severity Pie Chart
  const severityData = rules ? [
    { name: "Critical", value: rules.filter(r => r.severity === "critical").reduce((acc, r) => acc + r.count, 0), color: COLORS.critical },
    { name: "High", value: rules.filter(r => r.severity === "high").reduce((acc, r) => acc + r.count, 0), color: COLORS.high },
    { name: "Medium", value: rules.filter(r => r.severity === "medium").reduce((acc, r) => acc + r.count, 0), color: COLORS.medium },
    { name: "Low", value: rules.filter(r => r.severity === "low").reduce((acc, r) => acc + r.count, 0), color: COLORS.low },
  ].filter(d => d.value > 0) : [];

  // Prepare data for Rules Bar Chart
  const rulesChartData = rules?.map(r => ({
    name: r.name.length > 20 ? r.name.substring(0, 20) + "..." : r.name,
    count: r.count,
    fullName: r.name
  })) || [];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Clinical Analytics</h1>
        <p className="text-slate-500 mt-1">System-wide performance and alert distribution metrics.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-slate-100 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard 
              title="Total Alerts" 
              value={(stats?.totalOpen || 0) + (stats?.resolved || 0)} 
              icon={<Activity className="w-5 h-5 text-blue-600" />}
              trend="+12% from last month"
            />
            <MetricCard 
              title="Avg. Resolution" 
              value="4.2h" 
              icon={<Clock className="w-5 h-5 text-amber-600" />}
              trend="-0.5h from last month"
            />
            <MetricCard 
              title="Critical Rate" 
              value={`${Math.round(((stats?.critical || 0) / (stats?.totalOpen || 1)) * 100)}%`} 
              icon={<AlertTriangle className="w-5 h-5 text-destructive" />}
              trend="Stable"
            />
            <MetricCard 
              title="Resolution Rate" 
              value={`${Math.round(((stats?.resolved || 0) / ((stats?.totalOpen || 0) + (stats?.resolved || 0) || 1)) * 100)}%`} 
              icon={<CheckCircle className="w-5 h-5 text-emerald-600" />}
              trend="+5% from last month"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Severity Distribution */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100">
                <CardTitle className="text-lg font-semibold text-slate-800">Alert Severity Distribution</CardTitle>
              </CardHeader>
              <CardContent className="p-6 h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={severityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {severityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={ { borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' } }
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4">
                  {severityData.map((d) => (
                    <div key={d.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={ { backgroundColor: d.color } } />
                      <span className="text-sm text-slate-600">{d.name} ({d.value})</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cases by Rule */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100">
                <CardTitle className="text-lg font-semibold text-slate-800">Alerts by Detection Rule</CardTitle>
              </CardHeader>
              <CardContent className="p-6 h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rulesChartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={150} 
                      axisLine={false}
                      tickLine={false}
                      tick={ { fill: '#64748b', fontSize: 12 } }
                    />
                    <Tooltip 
                      cursor={ { fill: '#f8fafc' } }
                      contentStyle={ { borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' } }
                      formatter={(value: number) => [value, 'Total Alerts']}
                    />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

function MetricCard({ title, value, icon, trend }: { title: string; value: string | number; icon: React.ReactNode; trend: string }) {
  return (
    <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
            {icon}
          </div>
          <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
            {trend}
          </span>
        </div>
        <div className="mt-4">
          <h3 className="text-sm font-medium text-slate-500">{title}</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
