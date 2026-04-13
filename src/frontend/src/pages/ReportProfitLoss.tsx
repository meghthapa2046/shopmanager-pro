import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Printer, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";

function fmt(n: number) {
  return `$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

interface PLRow {
  label: string;
  amount: number;
  type: "section" | "income" | "expense" | "subtotal" | "net";
  indent?: boolean;
}

export default function ReportProfitLoss() {
  const { transactions, expenses } = useStoreContext();
  const [fromDate, setFromDate] = useState("2024-04-01");
  const [toDate, setToDate] = useState("2024-04-30");

  const data = useMemo(() => {
    const inRange = (d: string) => d >= fromDate && d <= toDate;

    const sales = transactions.filter(
      (t) =>
        t.type === "sale" && t.status === "completed" && inRange(t.createdAt),
    );
    const saleReturns = transactions.filter(
      (t) =>
        t.type === "sale_return" &&
        t.status === "completed" &&
        inRange(t.createdAt),
    );
    const purchases = transactions.filter(
      (t) =>
        t.type === "purchase" &&
        t.status === "completed" &&
        inRange(t.createdAt),
    );

    const totalRevenue = sales.reduce((s, t) => s + t.total, 0);
    const totalReturns = saleReturns.reduce((s, t) => s + t.total, 0);
    const netRevenue = totalRevenue - totalReturns;
    const cogs = purchases.reduce((s, t) => s + t.total, 0);
    const grossProfit = netRevenue - cogs;

    const periodExpenses = expenses.filter((e) => inRange(e.date));
    const expenseByCategory = periodExpenses.reduce<Record<string, number>>(
      (acc, e) => {
        acc[e.category] = (acc[e.category] ?? 0) + e.amount;
        return acc;
      },
      {},
    );
    const totalExpenses = periodExpenses.reduce((s, e) => s + e.amount, 0);
    const netProfit = grossProfit - totalExpenses;

    const rows: PLRow[] = [
      { label: "REVENUE", amount: 0, type: "section" },
      {
        label: "Gross Sales Revenue",
        amount: totalRevenue,
        type: "income",
        indent: true,
      },
      {
        label: "Less: Sales Returns",
        amount: totalReturns,
        type: "expense",
        indent: true,
      },
      { label: "Net Revenue", amount: netRevenue, type: "subtotal" },
      { label: "COST OF GOODS SOLD", amount: 0, type: "section" },
      {
        label: "Total Purchase Cost",
        amount: cogs,
        type: "expense",
        indent: true,
      },
      { label: "Gross Profit", amount: grossProfit, type: "subtotal" },
      { label: "OPERATING EXPENSES", amount: 0, type: "section" },
      ...Object.entries(expenseByCategory).map(([cat, amt]) => ({
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        amount: amt,
        type: "expense" as const,
        indent: true,
      })),
      {
        label: "Total Operating Expenses",
        amount: totalExpenses,
        type: "expense",
      },
      { label: "NET PROFIT / LOSS", amount: netProfit, type: "net" },
    ];

    return { rows, netProfit, grossProfit, netRevenue, totalExpenses, cogs };
  }, [transactions, expenses, fromDate, toDate]);

  const isProfit = data.netProfit >= 0;

  return (
    <div className="p-6">
      <PageHeader
        title="Profit & Loss Statement"
        subtitle="Income, cost of goods, and operating expenses overview"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Profit & Loss" },
        ]}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => window.print()}
              data-ocid="btn-print-pl"
            >
              <Printer size={13} />
              Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              data-ocid="btn-export-pl"
            >
              <Download size={13} />
              Export CSV
            </Button>
          </>
        }
      />

      {/* Date Range */}
      <div className="flex flex-wrap gap-3 mb-5 no-print">
        <div className="flex items-center gap-2">
          <label
            htmlFor="pl-from"
            className="text-xs text-muted-foreground whitespace-nowrap"
          >
            From
          </label>
          <Input
            id="pl-from"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="h-8 text-xs w-36 bg-muted/40 border-border"
            data-ocid="filter-from-date"
          />
        </div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="pl-to"
            className="text-xs text-muted-foreground whitespace-nowrap"
          >
            To
          </label>
          <Input
            id="pl-to"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="h-8 text-xs w-36 bg-muted/40 border-border"
            data-ocid="filter-to-date"
          />
        </div>
      </div>

      {/* Net Profit/Loss Banner */}
      <div
        className={`mb-5 rounded-md border p-4 flex items-center gap-4 ${
          isProfit
            ? "bg-accent/10 border-accent/30"
            : "bg-destructive/10 border-destructive/30"
        }`}
        data-ocid="pl-net-banner"
      >
        <div
          className={`p-2.5 rounded-lg ${isProfit ? "bg-accent/20" : "bg-destructive/20"}`}
        >
          {isProfit ? (
            <TrendingUp size={24} className="text-accent" />
          ) : (
            <TrendingDown size={24} className="text-destructive" />
          )}
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium">
            Net {isProfit ? "Profit" : "Loss"}
          </p>
          <p
            className={`text-3xl font-bold font-display ${
              isProfit ? "text-accent" : "text-destructive"
            }`}
          >
            {isProfit ? "+" : "-"}
            {fmt(data.netProfit)}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            For period {fromDate} — {toDate}
          </p>
        </div>
        <div className="flex-1" />
        <div className="hidden sm:grid grid-cols-3 gap-4 text-right">
          <div>
            <p className="text-xs text-muted-foreground">Net Revenue</p>
            <p className="text-base font-bold text-foreground">
              {fmt(data.netRevenue)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total COGS</p>
            <p className="text-base font-bold text-foreground">
              {fmt(data.cogs)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Expenses</p>
            <p className="text-base font-bold text-foreground">
              {fmt(data.totalExpenses)}
            </p>
          </div>
        </div>
      </div>

      {/* P&L Table */}
      <div className="bg-card border border-border rounded-md overflow-hidden">
        <table className="data-table min-w-full">
          <thead className="bg-muted/40">
            <tr>
              <th className="data-table-cell data-table-header border-b border-border py-2.5">
                Description
              </th>
              <th className="data-table-cell data-table-header border-b border-border py-2.5 text-right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => {
              if (row.type === "section") {
                return (
                  <tr key={row.label} className="bg-muted/30">
                    <td
                      colSpan={2}
                      className="data-table-cell py-2 text-xs font-bold text-muted-foreground uppercase tracking-widest"
                    >
                      {row.label}
                    </td>
                  </tr>
                );
              }
              if (row.type === "net") {
                return (
                  <tr
                    key={row.label}
                    className={isProfit ? "bg-accent/10" : "bg-destructive/10"}
                  >
                    <td className="data-table-cell py-3 font-bold text-foreground text-base">
                      {row.label}
                    </td>
                    <td
                      className={`data-table-cell py-3 text-right font-bold text-2xl font-display ${
                        isProfit ? "text-accent" : "text-destructive"
                      }`}
                    >
                      {isProfit ? "+" : "-"}
                      {fmt(row.amount)}
                    </td>
                  </tr>
                );
              }
              if (row.type === "subtotal") {
                return (
                  <tr key={row.label} className="bg-muted/20">
                    <td className="data-table-cell py-2.5 font-semibold text-foreground">
                      {row.label}
                    </td>
                    <td className="data-table-cell py-2.5 text-right font-semibold font-mono text-foreground">
                      {fmt(row.amount)}
                    </td>
                  </tr>
                );
              }
              return (
                <tr key={row.label} className="bg-card odd:bg-muted/10">
                  <td className="data-table-cell py-2.5 text-sm">
                    {row.indent && (
                      <span className="mr-4 text-muted-foreground/40 text-xs">
                        —
                      </span>
                    )}
                    <span className="text-muted-foreground">{row.label}</span>
                  </td>
                  <td
                    className={`data-table-cell py-2.5 text-right text-sm font-mono ${
                      row.type === "expense"
                        ? "text-destructive"
                        : "text-accent"
                    }`}
                  >
                    {row.type === "expense" ? "-" : "+"}
                    {fmt(row.amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
