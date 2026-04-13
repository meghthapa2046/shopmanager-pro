import { cn } from "@/lib/utils";
import type { TransactionStatus } from "../types";

type StatusVariant =
  | TransactionStatus
  | "in_stock"
  | "low_stock"
  | "out_of_stock"
  | "active"
  | "inactive"
  | string;

interface StatusBadgeProps {
  status: StatusVariant;
  className?: string;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  completed: {
    label: "Completed",
    className: "bg-accent/15 text-accent border-accent/25",
  },
  pending: {
    label: "Pending",
    className: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-destructive/15 text-destructive border-destructive/25",
  },
  in_stock: {
    label: "In Stock",
    className: "bg-accent/15 text-accent border-accent/25",
  },
  low_stock: {
    label: "Low Stock",
    className: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
  },
  out_of_stock: {
    label: "Out of Stock",
    className: "bg-destructive/15 text-destructive border-destructive/25",
  },
  active: {
    label: "Active",
    className: "bg-accent/15 text-accent border-accent/25",
  },
  inactive: {
    label: "Inactive",
    className: "bg-muted text-muted-foreground border-border",
  },
  admin: {
    label: "Admin",
    className: "bg-primary/15 text-primary border-primary/25",
  },
  manager: {
    label: "Manager",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  },
  storekeeper: {
    label: "StoreKeeper",
    className: "bg-purple-500/15 text-purple-400 border-purple-500/25",
  },
  cashier: {
    label: "Cashier",
    className: "bg-orange-500/15 text-orange-400 border-orange-500/25",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span
      data-ocid="status-badge"
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}
