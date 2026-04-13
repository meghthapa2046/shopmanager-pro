import { type Column, DataTable } from "@/components/DataTable";
import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  mockCustomers,
  mockProducts,
  mockSuppliers,
  mockTransactions,
} from "@/data/mock";
import type { Product, Transaction } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Download,
  Package,
  Printer,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
  Warehouse,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Derived Data Types ──────────────────────────────────────────────────────

interface TopProduct {
  id: string;
  name: string;
  units: number;
  revenue: number;
}

interface StockAlertRow extends Product {
  stockStatus: "low_stock" | "out_of_stock";
}

// ─── Chart Data ───────────────────────────────────────────────────────────────

const monthlyData = [
  { month: "Oct", sales: 7200, purchases: 3500 },
  { month: "Nov", sales: 6800, purchases: 3300 },
  { month: "Dec", sales: 7800, purchases: 3800 },
  { month: "Jan", sales: 3200, purchases: 1800 },
  { month: "Feb", sales: 4100, purchases: 2200 },
  { month: "Mar", sales: 3800, purchases: 2000 },
];

const salesTrend = [
  { month: "Oct", value: 7200 },
  { month: "Nov", value: 6800 },
  { month: "Dec", value: 7800 },
  { month: "Jan", value: 3200 },
  { month: "Feb", value: 4100 },
  { month: "Mar", value: 5600 },
];

const categoryData = [
  { name: "Electronics", value: 42 },
  { name: "Peripherals", value: 27 },
  { name: "Storage", value: 15 },
  { name: "Audio", value: 10 },
  { name: "Accessories", value: 6 },
];

const PIE_COLORS = [
  "oklch(0.7 0.16 195)",
  "oklch(0.68 0.2 290)",
  "oklch(0.78 0.17 140)",
  "oklch(0.72 0.21 30)",
  "oklch(0.7 0.19 340)",
];

const TOOLTIP_STYLE = {
  background: "oklch(0.22 0.01 220)",
  border: "1px solid oklch(0.28 0.01 220)",
  borderRadius: 6,
  fontSize: 12,
  color: "oklch(0.92 0.01 220)",
};

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useMetrics() {
  return useMemo(() => {
    const sales = mockTransactions.filter((t) => t.type === "sale");
    const purchases = mockTransactions.filter((t) => t.type === "purchase");
    const saleReturns = mockTransactions.filter(
      (t) => t.type === "sale_return",
    );
    const purchaseReturns = mockTransactions.filter(
      (t) => t.type === "purchase_return",
    );

    const totalSalesToday = sales.reduce((s, t) => s + t.total, 0);
    const totalPurchasesToday = purchases.reduce((s, t) => s + t.total, 0);
    const totalReturns = saleReturns.reduce((s, t) => s + t.total, 0);
    const netRevenue = totalSalesToday - totalReturns;
    const netProfit = netRevenue - totalPurchasesToday;

    const lowStockProducts = mockProducts.filter(
      (p) => p.quantity > 0 && p.quantity <= p.lowStockThreshold,
    );
    const outOfStock = mockProducts.filter((p) => p.quantity === 0);

    // Top 5 selling products
    const productRevenue: Record<
      string,
      { name: string; units: number; revenue: number }
    > = {};
    for (const t of sales) {
      for (const item of t.items) {
        if (!productRevenue[item.productId]) {
          productRevenue[item.productId] = {
            name: item.productName,
            units: 0,
            revenue: 0,
          };
        }
        productRevenue[item.productId].units += item.quantity;
        productRevenue[item.productId].revenue += item.total;
      }
    }
    const topProducts: TopProduct[] = Object.entries(productRevenue)
      .map(([id, v]) => ({ id, ...v }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    const recentTransactions = [...mockTransactions]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 5);

    const stockAlerts: StockAlertRow[] = [
      ...outOfStock.map((p) => ({
        ...p,
        stockStatus: "out_of_stock" as const,
      })),
      ...lowStockProducts.map((p) => ({
        ...p,
        stockStatus: "low_stock" as const,
      })),
    ].slice(0, 5);

    return {
      totalSalesToday,
      totalPurchasesToday,
      netProfit,
      lowStockCount: lowStockProducts.length + outOfStock.length,
      salesCount: sales.length,
      purchasesCount: purchases.length,
      returnsCount: saleReturns.length + purchaseReturns.length,
      totalCustomers: mockCustomers.length,
      totalSuppliers: mockSuppliers.length,
      topProducts,
      recentTransactions,
      stockAlerts,
    };
  }, []);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ActivityPill({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2 bg-muted/40 rounded-md px-3 py-2.5 border border-border">
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${color}`} />
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="ml-auto text-sm font-bold font-mono text-foreground">
        {value}
      </span>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export default function Dashboard() {
  const navigate = useNavigate();
  const metrics = useMetrics();
  const [loading] = useState(false);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  // Top Products columns
  const topProductCols: Column<TopProduct>[] = [
    {
      key: "name",
      header: "Product",
      render: (row) => (
        <span className="font-medium text-foreground">{row.name}</span>
      ),
    },
    {
      key: "units",
      header: "Units",
      align: "right",
      render: (row) => (
        <span className="font-mono text-foreground">{row.units}</span>
      ),
    },
    {
      key: "revenue",
      header: "Revenue",
      align: "right",
      render: (row) => (
        <span className="font-mono font-semibold text-accent">
          {fmt(row.revenue)}
        </span>
      ),
    },
  ];

  // Recent Transactions columns
  const txCols: Column<Transaction>[] = [
    {
      key: "invoiceNumber",
      header: "Invoice #",
      render: (row) => (
        <span className="font-mono text-xs text-primary font-semibold">
          {row.invoiceNumber}
        </span>
      ),
    },
    {
      key: "type",
      header: "Type",
      render: (row) => {
        const typeMap: Record<string, { label: string; cls: string }> = {
          sale: {
            label: "Sale",
            cls: "bg-accent/15 text-accent border-accent/25",
          },
          purchase: {
            label: "Purchase",
            cls: "bg-primary/15 text-primary border-primary/25",
          },
          sale_return: {
            label: "Sale Ret.",
            cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
          },
          purchase_return: {
            label: "PO Ret.",
            cls: "bg-orange-500/15 text-orange-400 border-orange-500/25",
          },
        };
        const t = typeMap[row.type] ?? {
          label: row.type,
          cls: "bg-muted text-muted-foreground border-border",
        };
        return (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${t.cls}`}
          >
            {t.label}
          </span>
        );
      },
    },
    {
      key: "partyName",
      header: "Customer / Supplier",
      render: (row) => <span className="text-foreground">{row.partyName}</span>,
    },
    {
      key: "total",
      header: "Amount",
      align: "right",
      render: (row) => (
        <span className="font-mono font-semibold text-foreground">
          {fmt(row.total)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "createdAt",
      header: "Date",
      render: (row) => (
        <span className="text-muted-foreground text-xs">{row.createdAt}</span>
      ),
    },
  ];

  // Stock Alerts columns
  const stockAlertCols: Column<StockAlertRow>[] = [
    {
      key: "name",
      header: "Product",
      render: (row) => (
        <div className="min-w-0">
          <div className="font-medium text-foreground truncate">{row.name}</div>
          <div className="text-xs text-muted-foreground font-mono">
            {row.sku}
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      render: (row) => (
        <span className="text-xs text-muted-foreground">{row.category}</span>
      ),
    },
    {
      key: "quantity",
      header: "In Stock",
      align: "right",
      render: (row) => (
        <span
          className={`font-mono font-bold ${row.quantity === 0 ? "text-destructive" : "text-yellow-400"}`}
        >
          {row.quantity}
        </span>
      ),
    },
    {
      key: "lowStockThreshold",
      header: "Reorder At",
      align: "right",
      render: (row) => (
        <span className="font-mono text-muted-foreground">
          {row.lowStockThreshold}
        </span>
      ),
    },
    {
      key: "stockStatus",
      header: "Status",
      render: (row) => <StatusBadge status={row.stockStatus} />,
    },
    {
      key: "id",
      header: "Action",
      sortable: false,
      render: (row) => (
        <button
          data-ocid="adjust-stock-link"
          className="text-xs text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-0.5"
          onClick={() =>
            navigate({
              to: "/inventory/adjust",
            })
          }
          aria-label={`Adjust stock for ${row.name}`}
          type="button"
        >
          Adjust <ArrowRight size={11} />
        </button>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="p-6 flex flex-col gap-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="p-5 flex flex-col gap-5">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <PageHeader
        title="Shop Dashboard"
        subtitle={`Overview of today's activity — ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`}
        breadcrumbs={[{ label: "Home" }, { label: "Dashboard" }]}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs no-print"
              data-ocid="dashboard-print-btn"
              onClick={() => window.print()}
            >
              <Printer size={13} /> Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs no-print"
              data-ocid="dashboard-export-btn"
            >
              <Download size={13} /> Export CSV
            </Button>
            <Button
              size="sm"
              className="h-8 gap-1.5 text-xs no-print"
              data-ocid="dashboard-new-sale-btn"
              onClick={() => navigate({ to: "/sales/new" })}
            >
              New Sale <ArrowRight size={13} />
            </Button>
          </>
        }
      />

      {/* ── Row 1: Metric Cards ──────────────────────────────────────────── */}
      <div
        className="grid grid-cols-2 xl:grid-cols-4 gap-3"
        data-ocid="metric-cards-row"
      >
        <MetricCard
          label="Total Sales Today"
          value={fmt(metrics.totalSalesToday)}
          icon={ShoppingBag}
          trend={12.4}
          trendLabel="vs. yesterday"
          iconColor="text-accent"
          mono
        />
        <MetricCard
          label="Total Purchases Today"
          value={fmt(metrics.totalPurchasesToday)}
          icon={ShoppingCart}
          trend={-5.2}
          trendLabel="vs. yesterday"
          iconColor="text-primary"
          mono
        />
        <MetricCard
          label={metrics.netProfit >= 0 ? "Net Profit Today" : "Net Loss Today"}
          value={`${metrics.netProfit >= 0 ? "+" : ""}${fmt(metrics.netProfit)}`}
          icon={metrics.netProfit >= 0 ? TrendingUp : TrendingDown}
          trend={metrics.netProfit >= 0 ? 8.1 : -8.1}
          trendLabel="profit margin"
          iconColor={
            metrics.netProfit >= 0 ? "text-accent" : "text-destructive"
          }
          mono
        />
        {/* Low Stock Alert Card — clickable, links to inventory */}
        <button
          type="button"
          className="metric-card flex flex-col gap-3 group cursor-pointer select-none text-left w-full"
          data-ocid="low-stock-metric-card"
          onClick={() => navigate({ to: "/inventory" })}
        >
          <div className="flex items-start justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Low Stock Alerts
            </span>
            <div className="p-1.5 rounded-md bg-muted/60 group-hover:bg-muted transition-smooth text-destructive">
              <AlertTriangle size={16} />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2">
            <span className="text-2xl font-bold text-destructive leading-none font-mono">
              {metrics.lowStockCount}
            </span>
            <span className="flex items-center gap-0.5 text-xs font-medium text-primary hover:underline">
              View <ArrowRight size={11} />
            </span>
          </div>
          <span className="text-xs text-muted-foreground leading-tight">
            {metrics.lowStockCount === 0
              ? "All products fully stocked"
              : "Products below reorder level"}
          </span>
        </button>
      </div>

      {/* ── Row 2: Activity Summary + Customer/Supplier ──────────────────── */}
      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-3"
        data-ocid="activity-row"
      >
        <div className="lg:col-span-2 bg-card border border-border rounded-md p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide">
              Today's Activity Summary
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-primary no-print"
              data-ocid="dashboard-refresh-btn"
            >
              <RefreshCw size={12} className="mr-1" /> Refresh
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <ActivityPill
              label="Sales"
              value={metrics.salesCount}
              color="bg-accent"
            />
            <ActivityPill
              label="Purchases"
              value={metrics.purchasesCount}
              color="bg-primary"
            />
            <ActivityPill
              label="Returns"
              value={metrics.returnsCount}
              color="bg-yellow-400"
            />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <MetricCard
            label="Total Customers"
            value={metrics.totalCustomers}
            icon={Users}
            iconColor="text-blue-400"
          />
          <MetricCard
            label="Total Suppliers"
            value={metrics.totalSuppliers}
            icon={Warehouse}
            iconColor="text-purple-400"
          />
        </div>
      </div>

      {/* ── Row 3: Top Products + Recent Transactions ────────────────────── */}
      <div
        className="grid grid-cols-1 xl:grid-cols-5 gap-4"
        data-ocid="main-tables-row"
      >
        {/* Top 5 Selling Products */}
        <div className="xl:col-span-2 bg-card border border-border rounded-md p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide flex items-center gap-2">
              <BarChart3 size={14} className="text-accent" />
              Top 5 Products
            </h2>
            <button
              type="button"
              data-ocid="view-all-products-btn"
              className="text-xs text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-0.5 no-print"
              onClick={() => navigate({ to: "/inventory" })}
            >
              View All <ArrowRight size={11} />
            </button>
          </div>
          <DataTable<TopProduct>
            data={metrics.topProducts}
            columns={topProductCols}
            pageSize={5}
            emptyMessage="No sales recorded yet."
          />
        </div>

        {/* Recent 5 Transactions */}
        <div className="xl:col-span-3 bg-card border border-border rounded-md p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide flex items-center gap-2">
              <ShoppingBag size={14} className="text-primary" />
              Recent Transactions
            </h2>
            <button
              type="button"
              data-ocid="view-all-transactions-btn"
              className="text-xs text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-0.5 no-print"
              onClick={() => navigate({ to: "/sales" })}
            >
              View All <ArrowRight size={11} />
            </button>
          </div>
          <DataTable<Transaction>
            data={metrics.recentTransactions}
            columns={txCols}
            pageSize={5}
            emptyMessage="No transactions recorded yet."
          />
        </div>
      </div>

      {/* ── Row 4: Stock Alerts ──────────────────────────────────────────── */}
      <div
        className="bg-card border border-border rounded-md p-4"
        data-ocid="stock-alerts-section"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide flex items-center gap-2">
            <AlertTriangle size={14} className="text-destructive" />
            Stock Alerts — Products Below Reorder Level
            {metrics.stockAlerts.length > 0 && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-bold bg-destructive/15 text-destructive border border-destructive/25">
                {metrics.stockAlerts.length}
              </span>
            )}
          </h2>
          <button
            type="button"
            data-ocid="view-all-stock-btn"
            className="text-xs text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-0.5 no-print"
            onClick={() => navigate({ to: "/inventory" })}
          >
            Full Inventory <ArrowRight size={11} />
          </button>
        </div>
        {metrics.stockAlerts.length === 0 ? (
          <div
            className="flex items-center gap-3 py-6 justify-center"
            data-ocid="stock-alerts-empty"
          >
            <Package size={20} className="text-accent" />
            <span className="text-sm text-muted-foreground">
              All products are adequately stocked.
            </span>
          </div>
        ) : (
          <DataTable<StockAlertRow>
            data={metrics.stockAlerts}
            columns={stockAlertCols}
            pageSize={5}
            emptyMessage="No stock alerts."
          />
        )}
      </div>

      {/* ── Row 5: Charts ────────────────────────────────────────────────── */}
      <div
        className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        data-ocid="charts-row"
      >
        <div className="bg-card border border-border rounded-md p-4">
          <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide mb-3">
            Monthly Performance
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyData} barGap={4} barSize={14}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.01 220)"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "oklch(0.58 0.01 220)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "oklch(0.58 0.01 220)" }}
                axisLine={false}
                tickLine={false}
                width={38}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Bar
                dataKey="sales"
                fill="oklch(0.7 0.16 195)"
                radius={[3, 3, 0, 0]}
                name="Sales"
              />
              <Bar
                dataKey="purchases"
                fill="oklch(0.7 0.15 145)"
                radius={[3, 3, 0, 0]}
                name="Purchases"
              />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm inline-block bg-primary" />
              Sales
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm inline-block bg-accent" />
              Purchases
            </span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-md p-4">
          <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide mb-3">
            Category Breakdown
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
              >
                {categoryData.map((cat, i) => (
                  <Cell
                    key={cat.name}
                    fill={PIE_COLORS[i % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
            {categoryData.map((cat, i) => (
              <span
                key={cat.name}
                className="flex items-center gap-1 text-xs text-muted-foreground"
              >
                <span
                  className="w-2 h-2 rounded-full inline-block flex-shrink-0"
                  style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                />
                {cat.name}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-md p-4">
          <h2 className="text-sm font-bold font-display text-foreground uppercase tracking-wide mb-3">
            Sales Trend
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={salesTrend}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.01 220)"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "oklch(0.58 0.01 220)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "oklch(0.58 0.01 220)" }}
                axisLine={false}
                tickLine={false}
                width={38}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="oklch(0.7 0.16 195)"
                strokeWidth={2}
                dot={{ r: 3, fill: "oklch(0.7 0.16 195)" }}
                name="Sales"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
