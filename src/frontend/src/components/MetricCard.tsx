import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  iconColor?: string;
  className?: string;
  mono?: boolean;
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  trendLabel,
  iconColor = "text-primary",
  className,
  mono = false,
}: MetricCardProps) {
  const isPositive = (trend ?? 0) >= 0;

  return (
    <div
      data-ocid="metric-card"
      className={cn(
        "metric-card flex flex-col gap-3 group cursor-default select-none",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
        <div
          className={cn(
            "p-1.5 rounded-md bg-muted/60 group-hover:bg-muted transition-smooth",
            iconColor,
          )}
        >
          <Icon size={16} />
        </div>
      </div>
      <div className="flex items-end justify-between gap-2">
        <span
          className={cn(
            "text-2xl font-bold text-foreground leading-none",
            mono && "font-mono",
          )}
        >
          {value}
        </span>
        {trend !== undefined && (
          <div
            className={cn(
              "flex items-center gap-0.5 text-xs font-medium",
              isPositive ? "text-accent" : "text-destructive",
            )}
          >
            {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      {trendLabel && (
        <span className="text-xs text-muted-foreground leading-tight">
          {trendLabel}
        </span>
      )}
    </div>
  );
}
