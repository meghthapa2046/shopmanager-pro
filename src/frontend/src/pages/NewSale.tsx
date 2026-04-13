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
import { useNavigate } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import type { Transaction, TransactionItem } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

export default function NewSale() {
  const store = useStoreContext();
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];
  const invNum = `INV-${String(Date.now()).slice(-4)}`;

  const [customerId, setCustomerId] = useState("");
  const [saleDate, setSaleDate] = useState(today);
  const [notes, setNotes] = useState("");
  const [saleStatus, setSaleStatus] = useState<"completed" | "pending">(
    "completed",
  );
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState<TransactionItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [qty, setQty] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);

  function addItem() {
    const product = store.products.find((p) => p.id === selectedProduct);
    if (!product) return;
    const price = unitPrice > 0 ? unitPrice : product.salePrice;
    const existing = items.findIndex((i) => i.productId === product.id);
    if (existing >= 0) {
      setItems((prev) =>
        prev.map((item, idx) =>
          idx === existing
            ? {
                ...item,
                quantity: item.quantity + qty,
                total: (item.quantity + qty) * item.unitPrice,
              }
            : item,
        ),
      );
    } else {
      setItems((prev) => [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          quantity: qty,
          unitPrice: price,
          total: qty * price,
        },
      ]);
    }
    setSelectedProduct("");
    setQty(1);
    setUnitPrice(0);
  }

  function updateItemQty(idx: number, newQty: number) {
    setItems((prev) =>
      prev.map((item, i) =>
        i === idx
          ? { ...item, quantity: newQty, total: newQty * item.unitPrice }
          : item,
      ),
    );
  }

  function removeItem(idx: number) {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  }

  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const total = Math.max(0, subtotal - discount);
  const customer = store.customers.find((c) => c.id === customerId);

  function handleSubmit() {
    if (!customerId) {
      toast.error("Please select a customer");
      return;
    }
    if (items.length === 0) {
      toast.error("Add at least one item");
      return;
    }
    const tx: Omit<Transaction, "id"> = {
      invoiceNumber: invNum,
      type: "sale",
      partyId: customerId,
      partyName: customer?.name ?? "",
      partyType: "customer",
      items,
      subtotal,
      discount,
      tax: 0,
      total,
      paid: saleStatus === "completed" ? total : 0,
      balance: saleStatus === "completed" ? 0 : total,
      status: saleStatus,
      notes,
      createdAt: saleDate,
      updatedAt: saleDate,
      createdBy: "current_user",
    };
    store.addTransaction(tx);
    toast.success(`Sale ${invNum} created successfully`);
    navigate({ to: "/sales" });
  }

  return (
    <div className="p-6 animate-fade-in">
      <PageHeader
        title="New Sale"
        subtitle={`Invoice: ${invNum}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "New Sale" },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Left: Sale Details */}
        <div className="bg-card border border-border rounded-md p-4 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
            Sale Details
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Label className="text-xs mb-1.5 block">Customer *</Label>
              <Select value={customerId} onValueChange={setCustomerId}>
                <SelectTrigger
                  data-ocid="select-customer"
                  className="h-9 text-sm"
                >
                  <SelectValue placeholder="Select customer..." />
                </SelectTrigger>
                <SelectContent>
                  {store.customers.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Sale Date</Label>
              <Input
                type="date"
                value={saleDate}
                onChange={(e) => setSaleDate(e.target.value)}
                className="h-9 text-sm bg-muted/20"
                data-ocid="input-sale-date"
              />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Status</Label>
              <Select
                value={saleStatus}
                onValueChange={(v) =>
                  setSaleStatus(v as "completed" | "pending")
                }
              >
                <SelectTrigger
                  data-ocid="select-status"
                  className="h-9 text-sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Discount ($)</Label>
              <Input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="h-9 text-sm font-mono"
                min={0}
                data-ocid="input-discount"
              />
            </div>
            <div className="col-span-2">
              <Label className="text-xs mb-1.5 block">Notes</Label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="text-sm resize-none h-20"
                placeholder="Optional notes for this sale..."
                data-ocid="input-notes"
              />
            </div>
          </div>
        </div>

        {/* Right: Add Products */}
        <div className="bg-card border border-border rounded-md p-4 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
            Add Product
          </h3>
          <div className="flex flex-col gap-3">
            <div>
              <Label className="text-xs mb-1.5 block">Product</Label>
              <Select
                value={selectedProduct}
                onValueChange={(v) => {
                  setSelectedProduct(v);
                  const p = store.products.find((x) => x.id === v);
                  if (p) setUnitPrice(p.salePrice);
                }}
              >
                <SelectTrigger
                  data-ocid="select-product"
                  className="h-9 text-sm"
                >
                  <SelectValue placeholder="Select product..." />
                </SelectTrigger>
                <SelectContent>
                  {store.products
                    .filter((p) => p.quantity > 0)
                    .map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} — {fmt(p.salePrice)} ({p.quantity} in stock)
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label className="text-xs mb-1.5 block">Quantity</Label>
                <Input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                  className="h-9 text-sm font-mono"
                  min={1}
                  data-ocid="input-qty"
                />
              </div>
              <div>
                <Label className="text-xs mb-1.5 block">Unit Price</Label>
                <Input
                  type="number"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Number(e.target.value))}
                  className="h-9 text-sm font-mono"
                  min={0}
                  data-ocid="input-unit-price"
                />
              </div>
              <div className="flex items-end">
                <Button
                  onClick={addItem}
                  disabled={!selectedProduct}
                  className="gap-1 text-xs w-full h-9"
                  data-ocid="btn-add-item"
                >
                  <Plus size={13} /> Add
                </Button>
              </div>
            </div>
            {selectedProduct && (
              <p className="text-xs text-muted-foreground">
                Line total:{" "}
                <span className="font-mono font-semibold text-foreground">
                  {fmt(qty * unitPrice)}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-card border border-border rounded-md overflow-hidden mb-4">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/20">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Line Items
          </h3>
          {items.length > 0 && (
            <span className="text-xs text-muted-foreground">
              {items.length} item{items.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
        <table className="data-table w-full">
          <thead className="bg-muted/40">
            <tr>
              <th className="data-table-cell data-table-header py-2.5">
                Product
              </th>
              <th className="data-table-cell data-table-header py-2.5">SKU</th>
              <th className="data-table-cell data-table-header py-2.5 text-right">
                Qty
              </th>
              <th className="data-table-cell data-table-header py-2.5 text-right">
                Unit Price
              </th>
              <th className="data-table-cell data-table-header py-2.5 text-right">
                Total
              </th>
              <th className="data-table-cell data-table-header py-2.5 text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-sm text-muted-foreground"
                >
                  No items added yet. Select a product above.
                </td>
              </tr>
            ) : (
              items.map((item, idx) => (
                <tr
                  key={item.productId}
                  className={`break-inside-avoid ${idx % 2 === 0 ? "bg-card" : "bg-muted/20"}`}
                >
                  <td className="data-table-cell py-2.5 text-sm font-medium">
                    {item.productName}
                  </td>
                  <td className="data-table-cell py-2.5 font-mono text-xs text-muted-foreground">
                    {item.sku}
                  </td>
                  <td className="data-table-cell py-2 text-right">
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItemQty(idx, Math.max(1, Number(e.target.value)))
                      }
                      className="h-7 w-16 text-xs font-mono text-right ml-auto"
                      min={1}
                    />
                  </td>
                  <td className="data-table-cell py-2.5 text-right font-mono text-sm">
                    {fmt(item.unitPrice)}
                  </td>
                  <td className="data-table-cell py-2.5 text-right font-mono text-sm font-semibold">
                    {fmt(item.total)}
                  </td>
                  <td className="data-table-cell py-2 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                      onClick={() => removeItem(idx)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={13} />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Totals + Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate({ to: "/sales" })}
            data-ocid="btn-cancel"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!customerId || items.length === 0}
            data-ocid="btn-save-sale"
          >
            {saleStatus === "completed" ? "Complete Sale" : "Save as Pending"}
          </Button>
        </div>

        <div className="bg-card border border-border rounded-md p-4 w-64 flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-mono">{fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Discount</span>
            <span className="font-mono text-destructive">-{fmt(discount)}</span>
          </div>
          <div className="flex justify-between font-semibold text-base border-t border-border pt-2 mt-1">
            <span>Grand Total</span>
            <span className="font-mono text-primary">{fmt(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
