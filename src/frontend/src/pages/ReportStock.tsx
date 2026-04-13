import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Download,
  Package,
  PackageSearch,
  Printer,
} from "lucide-react";
import { useMemo } from "react";
import type { Column } from "../components/DataTable";
import { DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import type { Product } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

function getStockStatus(p: Product): "in_stock" | "low_stock" | "out_of_stock" {
  if (p.quantity === 0) return "out_of_stock";
  if (p.quantity <= p.lowStockThreshold) return "low_stock";
  return "in_stock";
}

interface ProductRow extends Product {
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  stockValue: number;
}

const COLUMNS: Column<ProductRow>[] = [
  {
    key: "sku",
    header: "SKU",
    render: (r) => (
      <span className="font-mono text-xs text-primary">{r.sku}</span>
    ),
  },
  { key: "name", header: "Product" },
  { key: "category", header: "Category" },
  { key: "unit", header: "Unit", align: "center" },
  {
    key: "quantity",
    header: "Qty",
    align: "right",
    render: (r) => (
      <span
        className={
          r.quantity === 0
            ? "text-destructive font-bold"
            : r.quantity <= r.lowStockThreshold
              ? "text-yellow-400 font-bold"
              : "text-foreground"
        }
      >
        {r.quantity}
      </span>
    ),
  },
  {
    key: "lowStockThreshold",
    header: "Reorder At",
    align: "right",
    render: (r) => (
      <span className="text-muted-foreground">{r.lowStockThreshold}</span>
    ),
  },
  {
    key: "purchasePrice",
    header: "Buy Price",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.purchasePrice)}</span>,
  },
  {
    key: "salePrice",
    header: "Sale Price",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.salePrice)}</span>,
  },
  {
    key: "stockValue",
    header: "Stock Value",
    align: "right",
    render: (r) => (
      <span className="font-mono font-medium text-foreground">
        {fmt(r.stockValue)}
      </span>
    ),
  },
  {
    key: "stockStatus",
    header: "Status",
    render: (r) => <StatusBadge status={r.stockStatus} />,
  },
];

export default function ReportStock() {
  const { products } = useStoreContext();

  const rows: ProductRow[] = useMemo(
    () =>
      products.map((p) => ({
        ...p,
        stockStatus: getStockStatus(p),
        stockValue: p.quantity * p.purchasePrice,
      })),
    [products],
  );

  const totalStockValue = rows.reduce((s, r) => s + r.stockValue, 0);
  const lowStockCount = rows.filter(
    (r) => r.stockStatus === "low_stock",
  ).length;
  const outOfStockCount = rows.filter(
    (r) => r.stockStatus === "out_of_stock",
  ).length;

  const summaryCards = [
    {
      label: "Total Products",
      value: String(products.length),
      color: "text-primary",
      icon: <Package size={16} />,
    },
    {
      label: "Total Stock Value",
      value: fmt(totalStockValue),
      color: "text-accent",
      icon: <PackageSearch size={16} />,
    },
    {
      label: "Low Stock Items",
      value: String(lowStockCount),
      color: "text-yellow-400",
      icon: <AlertTriangle size={16} />,
    },
    {
      label: "Out of Stock",
      value: String(outOfStockCount),
      color: "text-destructive",
      icon: <AlertTriangle size={16} />,
    },
  ];

  return (
    <div className="p-6">
      <PageHeader
        title="Stock Report"
        subtitle="Full inventory snapshot with stock levels, valuations, and reorder indicators"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Stock" },
        ]}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              onClick={() => window.print()}
              data-ocid="btn-print-stock"
            >
              <Printer size={13} />
              Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 text-xs"
              data-ocid="btn-export-stock"
            >
              <Download size={13} />
              Export CSV
            </Button>
          </>
        }
      />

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
            </p>
          </div>
        ))}
      </div>

      {outOfStockCount > 0 && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-md p-3 mb-4 flex items-center gap-2 text-sm text-destructive no-print">
          <AlertTriangle size={15} />
          {outOfStockCount} product{outOfStockCount > 1 ? "s" : ""} out of stock
          — needs immediate restocking.
        </div>
      )}

      <div className="bg-card border border-border rounded-md p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">
          Product Inventory ({products.length} products)
        </h3>
        <DataTable
          data={rows}
          columns={COLUMNS}
          searchPlaceholder="Search by product or SKU..."
          searchKeys={["name", "sku", "category"]}
          pageSize={15}
        />
      </div>
    </div>
  );
}
