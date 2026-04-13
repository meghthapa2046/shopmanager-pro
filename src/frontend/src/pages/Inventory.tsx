import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Box,
  DollarSign,
  Layers,
  Plus,
  Printer,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { type Column, DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import type { Product, StockStatus } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

function getStockStatus(p: Product): StockStatus {
  if (p.quantity === 0) return "out_of_stock";
  if (p.quantity <= p.lowStockThreshold) return "low_stock";
  return "in_stock";
}

const CATEGORIES = [
  "Electronics",
  "Peripherals",
  "Accessories",
  "Storage",
  "Audio",
  "Other",
];

type FilterTab = "all" | "low_stock" | "out_of_stock";

interface ProductFormData {
  name: string;
  sku: string;
  category: string;
  unit: string;
  salePrice: string;
  purchasePrice: string;
  quantity: string;
  lowStockThreshold: string;
  supplierId: string;
}

const EMPTY_FORM: ProductFormData = {
  name: "",
  sku: "",
  category: "Electronics",
  unit: "pcs",
  salePrice: "",
  purchasePrice: "",
  quantity: "",
  lowStockThreshold: "5",
  supplierId: "s1",
};

const columns: Column<Product>[] = [
  {
    key: "sku",
    header: "SKU",
    render: (r) => (
      <span className="font-mono text-xs text-primary font-semibold">
        {r.sku}
      </span>
    ),
  },
  {
    key: "name",
    header: "Name",
    render: (r) => (
      <span className="font-medium text-foreground">{r.name}</span>
    ),
  },
  {
    key: "category",
    header: "Category",
    render: (r) => (
      <Badge variant="outline" className="text-xs font-normal">
        {r.category}
      </Badge>
    ),
  },
  {
    key: "quantity",
    header: "Current Stock",
    align: "right",
    render: (r) => (
      <span
        className={`font-mono font-bold ${
          r.quantity === 0
            ? "text-destructive"
            : r.quantity <= r.lowStockThreshold
              ? "text-yellow-400"
              : "text-foreground"
        }`}
      >
        {r.quantity}
      </span>
    ),
  },
  {
    key: "lowStockThreshold",
    header: "Reorder Level",
    align: "right",
    render: (r) => (
      <span className="font-mono text-muted-foreground">
        {r.lowStockThreshold}
      </span>
    ),
  },
  {
    key: "salePrice",
    header: "Unit Price",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.salePrice)}</span>,
  },
  {
    key: "purchasePrice",
    header: "Cost Price",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.purchasePrice)}</span>,
  },
  {
    key: "id",
    header: "Stock Value",
    align: "right",
    sortable: false,
    render: (r) => (
      <span className="font-mono font-semibold text-accent">
        {fmt(r.purchasePrice * r.quantity)}
      </span>
    ),
  },
  {
    key: "unit",
    header: "Status",
    sortable: false,
    render: (r) => <StatusBadge status={getStockStatus(r)} />,
  },
];

export default function Inventory() {
  const store = useStoreContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<ProductFormData>(EMPTY_FORM);

  const filteredProducts = useMemo(() => {
    if (activeTab === "all") return store.products;
    return store.products.filter((p) => getStockStatus(p) === activeTab);
  }, [store.products, activeTab]);

  const totalStockValue = store.products.reduce(
    (sum, p) => sum + p.purchasePrice * p.quantity,
    0,
  );
  const lowStockCount = store.products.filter(
    (p) => p.quantity > 0 && p.quantity <= p.lowStockThreshold,
  ).length;
  const outOfStockCount = store.products.filter((p) => p.quantity === 0).length;

  function setField(k: keyof ProductFormData, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function handleAdd() {
    if (!form.name.trim() || !form.sku.trim()) {
      toast.error("Name and SKU are required");
      return;
    }
    const salePrice = Number.parseFloat(form.salePrice);
    const purchasePrice = Number.parseFloat(form.purchasePrice);
    const quantity = Number.parseInt(form.quantity, 10);
    const lowStockThreshold = Number.parseInt(form.lowStockThreshold, 10);
    if (
      Number.isNaN(salePrice) ||
      Number.isNaN(purchasePrice) ||
      Number.isNaN(quantity) ||
      Number.isNaN(lowStockThreshold)
    ) {
      toast.error(
        "Enter valid numeric values for prices, stock, and threshold",
      );
      return;
    }
    store.addProduct({
      sku: form.sku.trim().toUpperCase(),
      name: form.name.trim(),
      category: form.category,
      unit: form.unit,
      salePrice,
      purchasePrice,
      quantity,
      lowStockThreshold,
      supplierId: form.supplierId,
    });
    toast.success(`Product "${form.name}" added to inventory`);
    setForm(EMPTY_FORM);
    setDialogOpen(false);
  }

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: "all", label: "All Products", count: store.products.length },
    { key: "low_stock", label: "Low Stock", count: lowStockCount },
    { key: "out_of_stock", label: "Out of Stock", count: outOfStockCount },
  ];

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader
        title="Inventory"
        subtitle="Track and manage your product stock levels"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Inventory" },
        ]}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => window.print()}
              data-ocid="btn-print-inventory"
            >
              <Printer size={13} /> Print Report
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => navigate({ to: "/inventory/adjust" })}
              data-ocid="btn-adjust-stock"
            >
              Adjust Stock
            </Button>
            <Button
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => setDialogOpen(true)}
              data-ocid="btn-add-product"
            >
              <Plus size={13} /> Add Product
            </Button>
          </>
        }
      />

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard
          label="Total Products"
          value={store.products.length}
          icon={Box}
          iconColor="text-primary"
        />
        <MetricCard
          label="Stock Value"
          value={fmt(totalStockValue)}
          icon={DollarSign}
          iconColor="text-accent"
          mono
        />
        <MetricCard
          label="Low Stock"
          value={lowStockCount}
          icon={AlertTriangle}
          iconColor="text-yellow-400"
          trendLabel="items below reorder level"
        />
        <MetricCard
          label="Out of Stock"
          value={outOfStockCount}
          icon={XCircle}
          iconColor="text-destructive"
          trendLabel="items need restocking"
        />
      </div>

      {/* Filter tabs */}
      <div
        className="flex gap-1 mb-4 bg-muted/40 p-1 rounded-md w-fit no-print"
        data-ocid="inventory-tabs"
      >
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            data-ocid={`tab-${tab.key}`}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-card text-foreground shadow-subtle"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Layers size={11} />
            {tab.label}
            <span
              className={`ml-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                activeTab === tab.key
                  ? tab.key === "low_stock"
                    ? "bg-yellow-500/15 text-yellow-400"
                    : tab.key === "out_of_stock"
                      ? "bg-destructive/15 text-destructive"
                      : "bg-primary/15 text-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <DataTable
        data={filteredProducts}
        columns={columns}
        searchKeys={["sku", "name", "category"]}
        searchPlaceholder="Search products..."
        pageSize={15}
        emptyMessage={
          activeTab === "low_stock"
            ? "No low stock items"
            : activeTab === "out_of_stock"
              ? "No out of stock items"
              : "No products found"
        }
      />

      {/* Add Product Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-base">
              Add New Product
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div>
              <Label className="text-xs mb-1.5 block">
                Product Name <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="e.g. Wireless Keyboard"
                className="h-9 text-sm"
                data-ocid="input-product-name"
              />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">
                SKU <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.sku}
                onChange={(e) => setField("sku", e.target.value)}
                placeholder="e.g. WK-001"
                className="h-9 text-sm font-mono"
                data-ocid="input-product-sku"
              />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Category</Label>
              <Select
                value={form.category}
                onValueChange={(v) => setField("category", v)}
              >
                <SelectTrigger
                  className="h-9 text-sm"
                  data-ocid="select-category"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Unit</Label>
              <Select
                value={form.unit}
                onValueChange={(v) => setField("unit", v)}
              >
                <SelectTrigger className="h-9 text-sm" data-ocid="select-unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["pcs", "box", "kg", "ltr", "set", "pair"].map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">
                Sale Price ($) <span className="text-destructive">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={form.salePrice}
                onChange={(e) => setField("salePrice", e.target.value)}
                placeholder="0.00"
                className="h-9 text-sm font-mono"
                data-ocid="input-sale-price"
              />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">
                Cost Price ($) <span className="text-destructive">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={form.purchasePrice}
                onChange={(e) => setField("purchasePrice", e.target.value)}
                placeholder="0.00"
                className="h-9 text-sm font-mono"
                data-ocid="input-cost-price"
              />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">
                Initial Stock <span className="text-destructive">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                value={form.quantity}
                onChange={(e) => setField("quantity", e.target.value)}
                placeholder="0"
                className="h-9 text-sm font-mono"
                data-ocid="input-initial-stock"
              />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Reorder Level</Label>
              <Input
                type="number"
                min="0"
                value={form.lowStockThreshold}
                onChange={(e) => setField("lowStockThreshold", e.target.value)}
                placeholder="5"
                className="h-9 text-sm font-mono"
                data-ocid="input-reorder-level"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setForm(EMPTY_FORM);
                setDialogOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleAdd}
              data-ocid="btn-confirm-add-product"
            >
              <Plus size={13} className="mr-1" /> Add Product
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
