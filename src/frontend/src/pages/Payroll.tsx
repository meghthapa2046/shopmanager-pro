import { Badge } from "@/components/ui/badge";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  Printer,
  Search,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useStoreContext } from "../components/Layout";
import type { PayrollRecord, PayrollStatus } from "../types";

const MONTH_OPTIONS = [
  { value: "2024-04", label: "April 2024" },
  { value: "2024-03", label: "March 2024" },
  { value: "2024-02", label: "February 2024" },
];

const STATUS_CONFIG: Record<
  PayrollStatus,
  {
    label: string;
    variant: "default" | "secondary" | "outline";
    icon: React.ElementType;
    className: string;
  }
> = {
  paid: {
    label: "Paid",
    variant: "default",
    icon: CheckCircle2,
    className: "bg-accent/15 text-accent border-accent/30",
  },
  pending: {
    label: "Pending",
    variant: "outline",
    icon: Clock,
    className:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  processing: {
    label: "Processing",
    variant: "secondary",
    icon: Loader2,
    className: "bg-primary/10 text-primary border-primary/30",
  },
};

function fmt(n: number) {
  return `$${n.toLocaleString()}`;
}

function printPayslip(record: PayrollRecord) {
  const win = window.open("", "_blank", "width=600,height=800");
  if (!win) return;
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Payslip — ${record.staffName} — ${record.month}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; color: #111; }
        h1 { font-size: 22px; margin-bottom: 4px; }
        .sub { color: #666; font-size: 13px; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        td { padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; }
        td:last-child { text-align: right; font-weight: 500; }
        .total td { font-size: 16px; font-weight: 700; border-top: 2px solid #111; border-bottom: none; }
        .badge { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px;
          background: #d1fae5; color: #065f46; }
        footer { margin-top: 32px; font-size: 12px; color: #aaa; text-align: center; }
      </style>
    </head>
    <body>
      <h1>ShopManager Pro — Payslip</h1>
      <div class="sub">Generated on ${new Date().toLocaleDateString()}</div>
      <table>
        <tr><td>Employee</td><td>${record.staffName}</td></tr>
        <tr><td>Role</td><td>${record.role.charAt(0).toUpperCase() + record.role.slice(1)}</td></tr>
        <tr><td>Department</td><td>${record.department}</td></tr>
        <tr><td>Pay Period</td><td>${record.month}</td></tr>
        <tr><td>Status</td><td><span class="badge">${record.status.toUpperCase()}</span></td></tr>
      </table>
      <table style="margin-top: 24px;">
        <tr><td>Base Salary</td><td>$${record.baseSalary.toLocaleString()}</td></tr>
        <tr><td>Bonus</td><td>+ $${record.bonus.toLocaleString()}</td></tr>
        <tr><td>Deductions</td><td>− $${record.deductions.toLocaleString()}</td></tr>
        <tr class="total"><td>Net Pay</td><td>$${record.netPay.toLocaleString()}</td></tr>
      </table>
      ${record.notes ? `<p style="margin-top:16px;font-size:13px;color:#555;">Notes: ${record.notes}</p>` : ""}
      <footer>ShopManager Pro • Confidential Payroll Document</footer>
    </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}

export default function Payroll() {
  const { payroll, updatePayrollStatus } = useStoreContext();
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("2024-04");
  const [statusFilter, setStatusFilter] = useState<PayrollStatus | "all">(
    "all",
  );

  const filtered = payroll.filter((r) => {
    const matchMonth = r.month === selectedMonth;
    const matchSearch =
      r.staffName.toLowerCase().includes(search.toLowerCase()) ||
      r.department.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return matchMonth && matchSearch && matchStatus;
  });

  const totalNetPay = filtered.reduce((s, r) => s + r.netPay, 0);
  const paidCount = filtered.filter((r) => r.status === "paid").length;
  const pendingCount = filtered.filter((r) => r.status === "pending").length;

  function handleMarkPaid(id: string) {
    updatePayrollStatus(id, "paid");
    toast.success("Payroll record marked as paid");
  }

  function printAll() {
    window.print();
  }

  return (
    <div className="p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 no-print">
        <div>
          <h1 className="text-xl font-bold font-display flex items-center gap-2">
            <Wallet size={20} className="text-primary" />
            Staff Payroll
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage monthly staff compensation and payslips
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={printAll}
          >
            <Printer size={13} />
            Print All
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs"
            data-ocid="btn-export-payroll"
          >
            <Download size={13} />
            Export
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Net Pay",
            value: fmt(totalNetPay),
            sub: `${filtered.length} employees`,
            className: "border-primary/20",
          },
          {
            label: "Paid",
            value: String(paidCount),
            sub: "processed",
            className: "border-accent/20",
          },
          {
            label: "Pending",
            value: String(pendingCount),
            sub: "awaiting approval",
            className: "border-yellow-500/20",
          },
          {
            label: "Total Bonus",
            value: fmt(filtered.reduce((s, r) => s + r.bonus, 0)),
            sub: "this period",
            className: "",
          },
        ].map((c) => (
          <div key={c.label} className={cn("metric-card", c.className)}>
            <p className="text-xs text-muted-foreground mb-1">{c.label}</p>
            <p className="text-2xl font-bold font-display">{c.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4 no-print">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search staff…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 pl-8 text-xs"
            data-ocid="payroll-search"
          />
        </div>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger
            className="h-8 w-36 text-xs"
            data-ocid="payroll-month-filter"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MONTH_OPTIONS.map((m) => (
              <SelectItem key={m.value} value={m.value}>
                {m.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as PayrollStatus | "all")}
        >
          <SelectTrigger
            className="h-8 w-32 text-xs"
            data-ocid="payroll-status-filter"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground w-[200px]">
                Employee
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground">
                Department
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                Base
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                Bonus
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                Deductions
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                Net Pay
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right no-print">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-12 text-muted-foreground text-sm"
                  data-ocid="payroll-empty"
                >
                  No payroll records for the selected period
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((r) => {
                const s = STATUS_CONFIG[r.status];
                const Icon = s.icon;
                return (
                  <TableRow
                    key={r.id}
                    data-ocid={`payroll-row-${r.id}`}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{r.staffName}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {r.role}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{r.department}</TableCell>
                    <TableCell className="text-right text-sm font-mono">
                      {fmt(r.baseSalary)}
                    </TableCell>
                    <TableCell className="text-right text-sm font-mono text-accent">
                      {r.bonus > 0 ? `+${fmt(r.bonus)}` : "—"}
                    </TableCell>
                    <TableCell className="text-right text-sm font-mono text-destructive">
                      {r.deductions > 0 ? `−${fmt(r.deductions)}` : "—"}
                    </TableCell>
                    <TableCell className="text-right text-sm font-bold font-mono">
                      {fmt(r.netPay)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={cn("gap-1 text-xs border", s.className)}
                        variant="outline"
                      >
                        <Icon size={11} />
                        {s.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right no-print">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0"
                          onClick={() => printPayslip(r)}
                          aria-label="Print payslip"
                          data-ocid={`btn-print-payslip-${r.id}`}
                        >
                          <Printer size={13} />
                        </Button>
                        {r.status !== "paid" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs px-2 border-accent/40 text-accent hover:bg-accent/10"
                            onClick={() => handleMarkPaid(r.id)}
                            data-ocid={`btn-mark-paid-${r.id}`}
                          >
                            Mark Paid
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer total */}
      {filtered.length > 0 && (
        <div className="mt-3 flex justify-end">
          <div className="bg-card border border-border rounded-md px-5 py-3 flex items-center gap-6 text-sm">
            <span className="text-muted-foreground">Period Total:</span>
            <span className="font-bold font-display text-lg">
              {fmt(totalNetPay)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
