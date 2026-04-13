import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Download,
  Package,
  Printer,
  RotateCcw,
  ShoppingCart,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Column } from "../components/DataTable";
import { DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import type { Transaction, TransactionStatus } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

const COLUMNS: Column<Transaction>[] = [
  {
    key: "invoiceNumber",
    header: "PO / Ref #",
    render: (r) => (
      <span className="font-mono text-xs text-primary">{r.invoiceNumber}</span>
    ),
  },
  { key: "createdAt", header: "Date" },
  { key: "partyName", header: "Supplier" },
  {
    key: "type",
    header: "Type",
    render: (r) => (
      <span className="text-xs font-medium capitalize">
        {r.type.replace("_", " ")}
      </span>
    ),
  },
  {
    key: "subtotal",
    header: "Subtotal",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.subtotal)}</span>,
  },
  {
    key: "discount",
    header: "Discount",
    align: "right",
    render: (r) =>
      r.discount > 0 ? (
        <span className="text-accent font-mono">-{fmt(r.discount)}</span>
      ) : (
        <span className="text-muted-foreground text-xs">—</span>
      ),
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    render: (r) => (
      <span className="font-mono font-semibold">{fmt(r.total)}</span>
    ),
  },
  {
    key: "paid",
    header: "Paid",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.paid)}</span>,
  },
  {
    key: "balance",
    header: "Balance",
    align: "right",
    render: (r) =>
      r.balance > 0 ? (
        <span className="text-destructive font-medium font-mono">
          {fmt(r.balance)}
        </span>
      ) : (
        <span className="text-accent text-xs">Cleared</span>
      ),
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <StatusBadge status={r.status} />,
  },
];

export default function ReportPurchases() {
  const { transactions } = useStoreContext();
  const [fromDate, setFromDate] = useState("2024-04-01");
  const [toDate, setToDate] = useState("2024-04-30");
  const [statusFilter, setStatusFilter] = useState<"all" | TransactionStatus>(
    "all",
  );

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const isPurchaseType =
        t.type === "purchase" || t.type === "purchase_return";
      const inRange = t.createdAt >= fromDate && t.createdAt <= toDate;
      const statusMatch = statusFilter === "all" || t.status === statusFilter;
      return isPurchaseType && inRange && statusMatch;
    });
  }, [transactions, fromDate, toDate, statusFilter]);

  const completedPurchases = filtered.filter(
    (t) => t.type === "purchase" && t.status === "completed",
  );
  const totalCost = completedPurchases.reduce((s, t) => s + t.total, 0);
  const totalDiscounts = filtered.reduce((s, t) => s + t.discount, 0);
  const totalReturns = filtered
    .filter((t) => t.type === "purchase_return")
    .reduce((s, t) => s + t.total, 0);

  const summaryCards = [
    {
      label: "Total Purchases",
      value: String(completedPurchases.length),
      suffix: "orders",
      icon: <ShoppingCart size={16} />,
      color: "text-blue-400",
    },
    {
      label: "Total Cost",
      value: fmt(totalCost),
      suffix: "",
      icon: <Package size={16} />,
      color: "text-blue-400",
    },
    {
      label: "Total Discounts",
      value: fmt(totalDiscounts),
      suffix: "",
      icon: <Package size={16} />,
      color: "text-accent",
    },
    {
      label: "Total Returns",
      value: fmt(totalReturns),
      suffix: "",
      icon: <RotateCcw size={16} />,
      color: "text-destructive",
    },
  ];

  return (
    <div className="p-6">
      <PageHeader
        title="Purchase Report"
        subtitle="Purchase orders, supplier costs, and procurement analytics"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Purchases" },
        ]}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => window.print()}
              data-ocid="btn-print-purchases"
            >
              <Printer size={13} />
              Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              data-ocid="btn-export-purchases"
            >
              <Download size={13} />
              Export CSV
            </Button>
          </>
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5 no-print">
        <div className="flex items-center gap-2">
          <label
            htmlFor="pur-from"
            className="text-xs text-muted-foreground whitespace-nowrap"
          >
            From
          </label>
          <Input
            id="pur-from"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="h-8 text-xs w-36 bg-muted/40 border-border"
            data-ocid="filter-from-date"
          />
        </div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="pur-to"
            className="text-xs text-muted-foreground whitespace-nowrap"
          >
            To
          </label>
          <Input
            id="pur-to"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="h-8 text-xs w-36 bg-muted/40 border-border"
            data-ocid="filter-to-date"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as "all" | TransactionStatus)}
        >
          <SelectTrigger
            className="h-8 w-36 text-xs bg-muted/40 border-border"
            data-ocid="filter-status"
          >
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {summaryCards.map((card) => (
          <div key={card.label} className="metric-card flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              <span className={card.color}>{card.icon}</span>
              <span className="text-xs text-muted-foreground">
                {card.label}
              </span>
            </div>
            <p className={`text-xl font-bold font-display ${card.color}`}>
              {card.value}
              {card.suffix && (
                <span className="text-xs font-normal text-muted-foreground ml-1">
                  {card.suffix}
                </span>
              )}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-md p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">
          Purchase Orders ({filtered.length})
        </h3>
        <DataTable
          data={filtered}
          columns={COLUMNS}
          searchPlaceholder="Search by PO# or supplier..."
          searchKeys={["invoiceNumber", "partyName"]}
          pageSize={10}
        />
      </div>
    </div>
  );
}
