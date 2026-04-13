import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowDown, ArrowUp, Printer, RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { type Column, DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import type { StockAdjustment } from "../types";

type AdjType = "in" | "out" | "correction";

const ADJ_TYPE_CONFIG: Record<
  AdjType,
  { label: string; icon: React.ReactNode; sign: 1 | -1 | 0 }
> = {
  in: {
    label: "Stock In (+)",
    icon: <ArrowUp size={12} className="text-accent" />,
    sign: 1,
  },
  out: {
    label: "Stock Out (−)",
    icon: <ArrowDown size={12} className="text-destructive" />,
    sign: -1,
  },
  correction: {
    label: "Correction (Set absolute)",
    icon: <RefreshCw size={12} className="text-primary" />,
    sign: 0,
  },
};

const historyColumns: Column<StockAdjustment>[] = [
  {
    key: "createdAt",
    header: "Date",
    render: (r) => (
      <span className="text-muted-foreground text-xs">{r.createdAt}</span>
    ),
  },
  {
    key: "productName",
    header: "Product",
    render: (r) => (
      <span className="font-medium text-foreground">{r.productName}</span>
    ),
  },
  {
    key: "sku",
    header: "SKU",
    render: (r) => (
      <span className="font-mono text-xs text-primary">{r.sku}</span>
    ),
  },
  {
    key: "previousQty",
    header: "Before",
    align: "right",
    render: (r) => (
      <span className="font-mono text-muted-foreground">{r.previousQty}</span>
    ),
  },
  {
    key: "adjustedQty",
    header: "Change",
    align: "right",
    render: (r) => {
      const isPositive = r.adjustedQty >= 0;
      return (
        <span
          className={`font-mono font-bold inline-flex items-center gap-0.5 ${
            isPositive ? "text-accent" : "text-destructive"
          }`}
        >
          {isPositive ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
          {Math.abs(r.adjustedQty)}
        </span>
      );
    },
  },
  {
    key: "newQty",
    header: "After",
    align: "right",
    render: (r) => (
      <span className="font-mono font-bold text-foreground">{r.newQty}</span>
    ),
  },
  {
    key: "adjustedQty",
    header: "Type",
    sortable: false,
    render: (r) => {
      if (r.adjustedQty > 0) return <StatusBadge status="in_stock" />;
      if (r.adjustedQty < 0) return <StatusBadge status="out_of_stock" />;
      return <StatusBadge status="pending" />;
    },
  },
  {
    key: "reason",
    header: "Reason",
    render: (r) => (
      <span className="text-muted-foreground text-xs truncate max-w-[200px] block">
        {r.reason}
      </span>
    ),
  },
  {
    key: "adjustedBy",
    header: "By",
    render: (r) => (
      <span className="text-xs text-muted-foreground">{r.adjustedBy}</span>
    ),
  },
];

export default function StockAdjust() {
  const store = useStoreContext();
  const [productId, setProductId] = useState("");
  const [adjType, setAdjType] = useState<AdjType>("in");
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");
  const [date, setDate] = useState(
    () => new Date().toISOString().split("T")[0],
  );

  const product = useMemo(
    () => store.products.find((p) => p.id === productId),
    [store.products, productId],
  );

  const previewQty = useMemo(() => {
    if (!product) return null;
    const qty = Number.parseInt(quantity, 10);
    if (Number.isNaN(qty) || qty < 0) return null;
    if (adjType === "correction") return qty;
    if (adjType === "in") return product.quantity + qty;
    return Math.max(0, product.quantity - qty);
  }, [product, adjType, quantity]);

  const adjustedQtyDelta = useMemo(() => {
    if (!product || previewQty === null) return null;
    return previewQty - product.quantity;
  }, [product, previewQty]);

  function handleSubmit() {
    if (!product) {
      toast.error("Select a product");
      return;
    }
    const qty = Number.parseInt(quantity, 10);
    if (Number.isNaN(qty) || qty < 0) {
      toast.error("Enter a valid positive quantity");
      return;
    }
    if (!reason.trim()) {
      toast.error("Provide a reason for adjustment");
      return;
    }
    const newQty =
      adjType === "correction"
        ? qty
        : adjType === "in"
          ? product.quantity + qty
          : Math.max(0, product.quantity - qty);
    const delta = newQty - product.quantity;
    store.addStockAdjustment({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      previousQty: product.quantity,
      adjustedQty: delta,
      newQty,
      reason: reason.trim(),
      adjustedBy: "Current User",
    });
    toast.success(`Stock adjusted: ${product.name} → ${newQty} units`);
    setProductId("");
    setAdjType("in");
    setQuantity("");
    setReason("");
    setDate(new Date().toISOString().split("T")[0]);
  }

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader
        title="Stock Adjustment"
        subtitle="Correct inventory quantities with a full audit trail"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Adjust Stock" },
        ]}
        actions={
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs"
            onClick={() => window.print()}
            data-ocid="btn-print-adjustments"
          >
            <Printer size={13} /> Print History
          </Button>
        }
      />

      {/* Two-column adjustment form */}
      <div className="bg-card border border-border rounded-md p-5 mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <RefreshCw size={14} className="text-primary" />
          New Stock Adjustment
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">
                Product <span className="text-destructive">*</span>
              </Label>
              <Select value={productId} onValueChange={setProductId}>
                <SelectTrigger
                  data-ocid="select-adjust-product"
                  className="h-9 text-sm"
                >
                  <SelectValue placeholder="Search & select product..." />
                </SelectTrigger>
                <SelectContent>
                  {store.products.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-xs text-primary">
                          {p.sku}
                        </span>
                        <span>{p.name}</span>
                        <span className="text-muted-foreground text-xs">
                          ({p.quantity} in stock)
                        </span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs mb-1.5 block">Adjustment Type</Label>
              <Select
                value={adjType}
                onValueChange={(v) => setAdjType(v as AdjType)}
              >
                <SelectTrigger
                  data-ocid="select-adj-type"
                  className="h-9 text-sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(ADJ_TYPE_CONFIG) as AdjType[]).map((k) => (
                    <SelectItem key={k} value={k}>
                      <span className="flex items-center gap-2">
                        {ADJ_TYPE_CONFIG[k].icon}
                        {ADJ_TYPE_CONFIG[k].label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs mb-1.5 block">
                Quantity <span className="text-destructive">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={
                  adjType === "correction"
                    ? "Enter new absolute quantity"
                    : "Enter quantity to adjust"
                }
                className="h-9 text-sm font-mono"
                data-ocid="input-adjustment-qty"
              />
            </div>

            {/* Live preview when product is selected */}
            {product && (
              <div
                className="bg-muted/40 border border-border rounded-md p-4"
                data-ocid="stock-preview"
              >
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3">
                  Stock Preview
                </p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">
                      Current
                    </p>
                    <p className="font-mono font-bold text-lg text-foreground">
                      {product.quantity}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Change</p>
                    <p
                      className={`font-mono font-bold text-lg ${
                        adjustedQtyDelta === null
                          ? "text-muted-foreground"
                          : adjustedQtyDelta >= 0
                            ? "text-accent"
                            : "text-destructive"
                      }`}
                    >
                      {adjustedQtyDelta === null
                        ? "—"
                        : adjustedQtyDelta >= 0
                          ? `+${adjustedQtyDelta}`
                          : adjustedQtyDelta}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">After</p>
                    <p
                      className={`font-mono font-bold text-lg ${
                        previewQty === null
                          ? "text-muted-foreground"
                          : previewQty === 0
                            ? "text-destructive"
                            : previewQty <= product.lowStockThreshold
                              ? "text-yellow-400"
                              : "text-accent"
                      }`}
                    >
                      {previewQty === null ? "—" : previewQty}
                    </p>
                  </div>
                </div>
                {previewQty !== null &&
                  previewQty <= product.lowStockThreshold &&
                  previewQty > 0 && (
                    <p className="text-xs text-yellow-400 mt-2 flex items-center gap-1">
                      ⚠ Result will be below reorder level (
                      {product.lowStockThreshold})
                    </p>
                  )}
                {previewQty === 0 && (
                  <p className="text-xs text-destructive mt-2">
                    ⚠ Product will be out of stock
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">
                Reason <span className="text-destructive">*</span>
              </Label>
              <Textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Damaged in transit, inventory count correction, customer return restocked..."
                className="text-sm resize-none h-24"
                data-ocid="input-adjust-reason"
              />
            </div>

            <div>
              <Label className="text-xs mb-1.5 block">Adjustment Date</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-9 text-sm"
                data-ocid="input-adj-date"
              />
            </div>

            {product && (
              <div className="bg-muted/20 border border-border rounded-md p-3 text-xs space-y-1.5">
                <p className="text-muted-foreground font-semibold uppercase tracking-wide text-[10px] mb-2">
                  Product Info
                </p>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SKU</span>
                  <span className="font-mono text-primary font-semibold">
                    {product.sku}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span className="text-foreground">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reorder At</span>
                  <span className="font-mono text-foreground">
                    {product.lowStockThreshold} units
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost Price</span>
                  <span className="font-mono text-foreground">
                    ${product.purchasePrice.toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            <div className="mt-auto pt-2">
              <Button
                onClick={handleSubmit}
                size="sm"
                className="w-full gap-1.5"
                data-ocid="btn-apply-adjustment"
              >
                <RefreshCw size={13} /> Apply Adjustment
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Adjustment history */}
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <span className="inline-block w-1.5 h-4 bg-primary rounded-full" />
          Adjustment History
          <span className="text-xs font-normal text-muted-foreground">
            ({store.stockAdjustments.length} records)
          </span>
        </h3>
      </div>
      <DataTable
        data={store.stockAdjustments}
        columns={historyColumns}
        searchKeys={["productName", "sku", "reason", "adjustedBy"]}
        searchPlaceholder="Search adjustments..."
        pageSize={10}
        emptyMessage="No stock adjustments recorded yet"
      />
    </div>
  );
}
