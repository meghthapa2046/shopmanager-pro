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
import { Plus, Printer } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { type Column, DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import type { Transaction, TransactionType } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

function TypeBadge({ type }: { type: TransactionType }) {
  const isSaleReturn = type === "sale_return";
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
        isSaleReturn
          ? "bg-blue-500/15 text-blue-400 border-blue-500/25"
          : "bg-orange-500/15 text-orange-400 border-orange-500/25"
      }`}
    >
      {isSaleReturn ? "Sale Return" : "Purchase Return"}
    </span>
  );
}

const columns: Column<Transaction>[] = [
  {
    key: "invoiceNumber",
    header: "Ref #",
    render: (r) => (
      <span className="font-mono text-xs text-primary">{r.invoiceNumber}</span>
    ),
  },
  { key: "createdAt", header: "Date" },
  {
    key: "type",
    header: "Type",
    render: (r) => <TypeBadge type={r.type} />,
  },
  { key: "partyName", header: "Party" },
  {
    key: "items",
    header: "Items",
    align: "center",
    render: (r) => <span className="font-mono text-xs">{r.items.length}</span>,
  },
  {
    key: "total",
    header: "Amount",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.total)}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <StatusBadge status={r.status} />,
  },
];

type ReturnType = "sale_return" | "purchase_return";

export default function Returns() {
  const store = useStoreContext();

  const [typeFilter, setTypeFilter] = useState<"all" | ReturnType>("all");
  const [showForm, setShowForm] = useState(false);

  // Quick return form state
  const [returnType, setReturnType] = useState<ReturnType>("sale_return");
  const [originalRef, setOriginalRef] = useState("");
  const [returnProduct, setReturnProduct] = useState("");
  const [returnQty, setReturnQty] = useState(1);
  const [returnReason, setReturnReason] = useState("");

  const returns = useMemo(() => {
    return store.transactions.filter((t) => {
      if (t.type !== "sale_return" && t.type !== "purchase_return")
        return false;
      if (typeFilter !== "all" && t.type !== typeFilter) return false;
      return true;
    });
  }, [store.transactions, typeFilter]);

  const totalReturns = returns.reduce((s, t) => s + t.total, 0);

  // Find original transaction details for party reference
  function getPartyForReturn(type: ReturnType): {
    partyId: string;
    partyName: string;
    partyType: "customer" | "supplier";
  } {
    const origTx = store.transactions.find(
      (t) =>
        t.invoiceNumber === originalRef &&
        (type === "sale_return" ? t.type === "sale" : t.type === "purchase"),
    );
    if (origTx) {
      return {
        partyId: origTx.partyId,
        partyName: origTx.partyName,
        partyType: origTx.partyType,
      };
    }
    // Fallback: use first available
    if (type === "sale_return" && store.customers.length > 0) {
      const c = store.customers[0];
      return { partyId: c.id, partyName: c.name, partyType: "customer" };
    }
    if (type === "purchase_return" && store.suppliers.length > 0) {
      const s = store.suppliers[0];
      return { partyId: s.id, partyName: s.name, partyType: "supplier" };
    }
    return { partyId: "", partyName: "Unknown", partyType: "customer" };
  }

  function handleSubmitReturn() {
    if (!returnProduct) {
      toast.error("Please select a product");
      return;
    }
    if (!originalRef.trim()) {
      toast.error("Please enter original transaction reference");
      return;
    }
    if (!returnReason.trim()) {
      toast.error("Please enter a return reason");
      return;
    }

    const product = store.products.find((p) => p.id === returnProduct);
    if (!product) {
      toast.error("Product not found");
      return;
    }

    const price =
      returnType === "sale_return" ? product.salePrice : product.purchasePrice;
    const itemTotal = returnQty * price;
    const party = getPartyForReturn(returnType);
    const refNum = `${returnType === "sale_return" ? "SR" : "PR"}-${String(Date.now()).slice(-4)}`;

    const tx: Omit<Transaction, "id"> = {
      invoiceNumber: refNum,
      type: returnType,
      partyId: party.partyId,
      partyName: party.partyName,
      partyType: party.partyType,
      items: [
        {
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          quantity: returnQty,
          unitPrice: price,
          total: itemTotal,
        },
      ],
      subtotal: itemTotal,
      discount: 0,
      tax: 0,
      total: itemTotal,
      paid: itemTotal,
      balance: 0,
      status: "completed",
      notes: `Return for ${originalRef}. Reason: ${returnReason}`,
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      createdBy: "current_user",
    };
    store.addTransaction(tx);
    toast.success(`Return ${refNum} recorded successfully`);
    setReturnProduct("");
    setReturnQty(1);
    setReturnReason("");
    setOriginalRef("");
    setShowForm(false);
  }

  function resetForm() {
    setReturnProduct("");
    setReturnQty(1);
    setReturnReason("");
    setOriginalRef("");
    setShowForm(false);
  }

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader
        title="Returns"
        subtitle={`${returns.length} return transactions`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Returns" },
        ]}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => window.print()}
              data-ocid="btn-print-returns"
            >
              <Printer size={13} /> Print
            </Button>
            <Button
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => setShowForm((f) => !f)}
              data-ocid="btn-new-return"
            >
              <Plus size={13} /> Record Return
            </Button>
          </>
        }
      />

      {/* Quick Return Form */}
      {showForm && (
        <div
          className="bg-card border border-border rounded-md p-4 mb-4 animate-fade-in"
          data-ocid="return-form"
        >
          <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2 mb-4">
            Record New Return
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Return info */}
            <div className="flex flex-col gap-3">
              <div>
                <Label className="text-xs mb-1.5 block">Return Type *</Label>
                <Select
                  value={returnType}
                  onValueChange={(v) => setReturnType(v as ReturnType)}
                >
                  <SelectTrigger
                    data-ocid="select-return-type"
                    className="h-9 text-sm"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale_return">Sale Return</SelectItem>
                    <SelectItem value="purchase_return">
                      Purchase Return
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs mb-1.5 block">
                  Original Transaction Ref *
                </Label>
                <Input
                  value={originalRef}
                  onChange={(e) => setOriginalRef(e.target.value)}
                  className="h-9 text-sm font-mono"
                  placeholder="e.g. INV-7890 or PO-0045"
                  data-ocid="input-original-ref"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Enter the invoice or PO number of the original transaction
                </p>
              </div>
              <div>
                <Label className="text-xs mb-1.5 block">Return Reason *</Label>
                <Textarea
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  className="text-sm resize-none h-20"
                  placeholder="Describe the reason for return..."
                  data-ocid="input-return-reason"
                />
              </div>
            </div>

            {/* Right: Product info */}
            <div className="flex flex-col gap-3">
              <div>
                <Label className="text-xs mb-1.5 block">Product *</Label>
                <Select value={returnProduct} onValueChange={setReturnProduct}>
                  <SelectTrigger
                    data-ocid="select-return-product"
                    className="h-9 text-sm"
                  >
                    <SelectValue placeholder="Select product being returned..." />
                  </SelectTrigger>
                  <SelectContent>
                    {store.products.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} ({p.sku})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs mb-1.5 block">
                  Return Quantity *
                </Label>
                <Input
                  type="number"
                  value={returnQty}
                  onChange={(e) =>
                    setReturnQty(Math.max(1, Number(e.target.value)))
                  }
                  className="h-9 text-sm font-mono"
                  min={1}
                  data-ocid="input-return-qty"
                />
              </div>
              {returnProduct && (
                <div className="bg-muted/30 rounded-md p-3 text-sm flex flex-col gap-1.5 border border-border">
                  <p className="text-xs text-muted-foreground font-medium">
                    Return Summary
                  </p>
                  {(() => {
                    const p = store.products.find(
                      (x) => x.id === returnProduct,
                    );
                    if (!p) return null;
                    const price =
                      returnType === "sale_return"
                        ? p.salePrice
                        : p.purchasePrice;
                    return (
                      <>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            Unit Price
                          </span>
                          <span className="font-mono">{fmt(price)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-sm border-t border-border pt-1.5">
                          <span>Total Refund</span>
                          <span className="font-mono text-primary">
                            {fmt(returnQty * price)}
                          </span>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
              <div className="flex gap-2 mt-auto pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetForm}
                  data-ocid="btn-cancel-return"
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSubmitReturn}
                  data-ocid="btn-submit-return"
                >
                  Submit Return
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters + Summary */}
      <div className="flex flex-wrap items-center gap-3 mb-4 bg-card border border-border rounded-md p-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">
            Type:
          </span>
          <Select
            value={typeFilter}
            onValueChange={(v) => setTypeFilter(v as "all" | ReturnType)}
          >
            <SelectTrigger
              data-ocid="filter-return-type"
              className="h-8 w-40 text-xs border-border bg-muted/40"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Returns</SelectItem>
              <SelectItem value="sale_return">Sale Returns</SelectItem>
              <SelectItem value="purchase_return">Purchase Returns</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Total Returns</p>
            <p className="font-mono text-sm font-semibold text-destructive">
              {fmt(totalReturns)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Count</p>
            <p className="font-mono text-sm font-semibold">{returns.length}</p>
          </div>
        </div>
      </div>

      <DataTable
        data={returns}
        columns={columns}
        searchKeys={["invoiceNumber", "partyName"]}
        searchPlaceholder="Search returns by ref # or party..."
        pageSize={15}
        emptyMessage="No return transactions found. Use 'Record Return' to add one."
      />
    </div>
  );
}
