import { useCases } from "@/hooks/use-clinical";
import { CaseDetailsModal } from "@/components/CaseDetailsModal";
import { StatusBadge } from "@/components/StatusBadge";
import { useState } from "react";
import { format } from "date-fns";
import { Search, Filter, ArrowUpDown } from "lucide-react";

export default function AllCases() {
  const { data: cases, isLoading } = useCases();
  const [selectedCaseId, setSelectedCaseId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filteredCases = cases?.filter(c => 
    c.caseNumber.toLowerCase().includes(search.toLowerCase()) ||
    c.patientId.toLowerCase().includes(search.toLowerCase()) ||
    c.rule.name.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-display">All Cases</h1>
          <p className="text-slate-500 mt-1">Complete registry of all clinical alerts and cases.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-xl shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all font-medium text-sm">
            Export CSV
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by Case #, Patient ID, or Rule..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
             <Filter className="w-4 h-4" /> Filter
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
             <ArrowUpDown className="w-4 h-4" /> Sort
           </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400">Loading cases...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium uppercase text-xs border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Case Details</th>
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Severity</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Opened At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCases.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                      No cases found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredCases.map((c) => (
                    <tr 
                      key={c.id} 
                      onClick={() => setSelectedCaseId(c.id)}
                      className="group hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="font-mono font-medium text-slate-800 group-hover:text-primary transition-colors">
                          {c.caseNumber}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 max-w-[200px] truncate">
                          {c.rule.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-600">
                        {c.patientId}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {c.department}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge type={c.severity as any} kind="severity" />
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge type={c.status as any} />
                      </td>
                      <td className="px-6 py-4 text-right text-slate-500 tabular-nums">
                        {format(new Date(c.openedAt), "MMM d, HH:mm")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <CaseDetailsModal 
        caseId={selectedCaseId} 
        open={!!selectedCaseId} 
        onOpenChange={(open) => !open && setSelectedCaseId(null)} 
      />
    </div>
  );
}
