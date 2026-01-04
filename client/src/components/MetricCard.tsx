import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  variant?: "default" | "critical" | "warning" | "success";
}

export function MetricCard({ 
  title, 
  value, 
  icon, 
  trend, 
  trendUp, 
  className,
  variant = "default" 
}: MetricCardProps) {
  
  const variants = {
    default: "bg-card border-border/50 text-foreground",
    critical: "bg-red-50 border-red-100 text-red-900 dark:bg-red-900/10 dark:border-red-900/20 dark:text-red-200",
    warning: "bg-orange-50 border-orange-100 text-orange-900 dark:bg-orange-900/10 dark:border-orange-900/20 dark:text-orange-200",
    success: "bg-green-50 border-green-100 text-green-900 dark:bg-green-900/10 dark:border-green-900/20 dark:text-green-200",
  };

  return (
    <div className={cn(
      "rounded-2xl p-6 shadow-sm border transition-all duration-300 hover:shadow-md hover:-translate-y-1",
      variants[variant],
      className
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-background/50 rounded-xl backdrop-blur-sm shadow-sm ring-1 ring-black/5">
          {icon}
        </div>
        {trend && (
          <div className={cn(
            "text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1",
            trendUp ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          )}>
            {trend}
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium opacity-70 mb-1 font-display uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold tracking-tight font-sans">{value}</h3>
      </div>
    </div>
  );
}
