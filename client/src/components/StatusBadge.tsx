import { cn } from "@/lib/utils";

type StatusType = "open" | "escalated" | "in_progress" | "resolved";
type SeverityType = "critical" | "high" | "medium" | "low";

interface BadgeProps {
  type: StatusType | SeverityType;
  kind?: "status" | "severity";
  className?: string;
}

export function StatusBadge({ type, kind = "status", className }: BadgeProps) {
  const styles: Record<string, string> = {
    // Statuses
    open: "bg-blue-100 text-blue-700 border-blue-200",
    escalated: "bg-purple-100 text-purple-700 border-purple-200",
    in_progress: "bg-amber-100 text-amber-700 border-amber-200",
    resolved: "bg-green-100 text-green-700 border-green-200",
    
    // Severities
    critical: "bg-red-100 text-red-700 border-red-200 font-bold",
    high: "bg-orange-100 text-orange-700 border-orange-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-slate-100 text-slate-600 border-slate-200",
  };

  const labels: Record<string, string> = {
    open: "Open",
    escalated: "Escalated",
    in_progress: "In Progress",
    resolved: "Resolved",
    critical: "Critical",
    high: "High",
    medium: "Medium",
    low: "Low",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border shadow-sm",
      styles[type.toLowerCase()] || "bg-gray-100 text-gray-800",
      className
    )}>
      {labels[type.toLowerCase()] || type}
    </span>
  );
}
