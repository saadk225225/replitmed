import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCase } from "@/hooks/use-clinical";
import { format } from "date-fns";
import { StatusBadge } from "./StatusBadge";
import { Loader2, Calendar, User, FileText, AlertTriangle, Hash, Building2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface CaseDetailsModalProps {
  caseId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CaseDetailsModal({ caseId, open, onOpenChange }: CaseDetailsModalProps) {
  const { data: caseDetails, isLoading } = useCase(caseId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden gap-0 rounded-2xl border-0 shadow-2xl">
        {isLoading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : caseDetails ? (
          <>
            <div className="bg-slate-900 p-6 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold font-display tracking-tight">Case {caseDetails.caseNumber}</h2>
                    <StatusBadge type={caseDetails.status as any} />
                  </div>
                  <p className="text-slate-400 flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4" />
                    Opened {format(new Date(caseDetails.openedAt), "MMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
                <StatusBadge type={caseDetails.severity as any} kind="severity" className="px-4 py-1.5 text-sm" />
              </div>
            </div>

            <div className="p-6 bg-background space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Patient Info */}
              <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Patient ID</h3>
                  <p className="text-lg font-mono font-bold text-slate-900">{caseDetails.patientId}</p>
                </div>
                <div className="ml-auto text-right">
                   <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Department</h3>
                   <div className="flex items-center justify-end gap-1.5 mt-0.5">
                     <Building2 className="w-4 h-4 text-slate-400" />
                     <p className="text-sm font-medium text-slate-900">{caseDetails.department}</p>
                   </div>
                </div>
              </div>

              {/* Rule Violation */}
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Triggered Rule
                </h3>
                <div className="p-4 bg-red-50/50 border border-red-100 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-red-100 rounded-lg text-red-600">
                      <Hash className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-red-900">{caseDetails.rule.name}</p>
                      <p className="text-sm text-red-700 mt-1">
                        Severity Level: <span className="font-medium capitalize">{caseDetails.rule.severity}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Clinical Findings
                </h3>
                <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl text-slate-700 leading-relaxed">
                  {caseDetails.resultDescription}
                </div>
              </div>

              {/* Owner Info */}
              <div className="text-xs text-slate-400 text-right pt-2">
                Case assigned to: <span className="font-medium text-slate-600">{caseDetails.owner}</span>
              </div>
            </div>
            
            <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
               <button onClick={() => onOpenChange(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-200 transition-colors">
                 Close
               </button>
               <button className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
                 Take Action
               </button>
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-muted-foreground">Case not found</div>
        )}
      </DialogContent>
    </Dialog>
  );
}
