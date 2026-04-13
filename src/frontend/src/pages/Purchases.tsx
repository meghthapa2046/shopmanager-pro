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
import { useNavigate } from "@tanstack/react-router";
import { Eye, FileDown, Plus, Printer } from "lucide-react";
import { useMemo, useState } from "react";
import { type Column, DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import {
  ReceiptPreviewModal,
  downloadPDF,
  printReceipt,
} from "../components/ReceiptPrint";
import { StatusBadge } from "../components/StatusBadge";
import type { Transaction, TransactionStatus } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

const columns: Column<Transaction>[] = [
  {
    key: "invoiceNumber",
    header: "PO #",
    render: (r) => (
      <span className="font-mono text-xs text-primary">{r.invoiceNumber}</span>
    ),
  },
  { key: "createdAt", header: "Date" },
  { key: "partyName", header: "Supplier" },
  {
    key: "items",
    header: "Items",
    align: "center",
    render: (r) => <span className="font-mono text-xs">{r.items.length}</span>,
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.total)}</span>,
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
    render: (r) => (
      <span
        className={`font-mono ${r.balance > 0 ? "text-destructive" : "text-accent"}`}
      >
        {fmt(r.balance)}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <StatusBadge status={r.status} />,
  },
];

type FilterStatus = TransactionStatus | "all";

export default function Purchases() {
  const store = useStoreContext();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [previewTx, setPreviewTx] = useState<Transaction | null>(null);

  const purchases = useMemo(() => {
    return store.transactions.filter((t) => {
      if (t.type !== "purchase") return false;
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (dateFrom && t.createdAt < dateFrom) return false;
      if (dateTo && t.createdAt > dateTo) return false;
      return true;
    });
  }, [store.transactions, statusFilter, dateFrom, dateTo]);

  const totalAmount = purchases.reduce((s, t) => s + t.total, 0);
  const totalPaid = purchases.reduce((s, t) => s + t.paid, 0);
  const totalBalance = purchases.reduce((s, t) => s + t.balance, 0);

  return (
    <div className="p-6 animate-fade-in">
      {/* Receipt/PO preview modal */}
      <ReceiptPreviewModal
        transaction={previewTx}
        onClose={() => setPreviewTx(null)}
        docType="purchase-order"
      />

      <div>
        <PageHeader
          title="Purchases"
          subtitle={`${purchases.length} purchase orders`}
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Purchases" },
          ]}
          actions={
            <Button
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => navigate({ to: "/purchases/new" })}
              data-ocid="btn-new-purchase"
            >
              <Plus size={13} /> New Purchase
            </Button>
          }
        />

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-4 bg-card border border-border rounded-md p-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">
              Status:
            </span>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v as FilterStatus)}
            >
              <SelectTrigger
                data-ocid="filter-status-purchases"
                className="h-8 w-36 text-xs border-border bg-muted/40"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">
              From:
            </span>
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="h-8 text-xs w-36 bg-muted/40 border-border"
              data-ocid="filter-date-from-purchases"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">
              To:
            </span>
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="h-8 text-xs w-36 bg-muted/40 border-border"
              data-ocid="filter-date-to-purchases"
            />
          </div>
          {(statusFilter !== "all" || dateFrom || dateTo) && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs text-muted-foreground"
              onClick={() => {
                setStatusFilter("all");
                setDateFrom("");
                setDateTo("");
              }}
            >
              Clear filters
            </Button>
          )}
        </div>

        {/* Summary row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {[
            {
              label: "Orders",
              value: String(purchases.length),
              highlight: false,
            },
            {
              label: "Total Amount",
              value: fmt(totalAmount),
              highlight: false,
            },
            { label: "Total Paid", value: fmt(totalPaid), highlight: false },
            {
              label: "Outstanding",
              value: fmt(totalBalance),
              highlight: totalBalance > 0,
            },
          ].map(({ label, value, highlight }) => (
            <div
              key={label}
              className="bg-card border border-border rounded-md px-3 py-2"
            >
              <p className="text-xs text-muted-foreground">{label}</p>
              <p
                className={`font-mono text-sm font-semibold mt-0.5 ${highlight ? "text-destructive" : "text-foreground"}`}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        <DataTable
          data={purchases}
          columns={columns}
          searchKeys={["invoiceNumber", "partyName"]}
          searchPlaceholder="Search by PO# or supplier..."
          pageSize={15}
          actions={(row) => (
            <div className="flex items-center gap-1 justify-end">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => setSelectedTx(row)}
                aria-label="View order"
                data-ocid="btn-view-purchase"
              >
                <Eye size={13} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => setPreviewTx(row)}
                aria-label="Print purchase order"
                data-ocid="btn-print-purchase-row"
              >
                <Printer size={13} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => downloadPDF(row, "purchase-order")}
                aria-label="Download PDF"
                data-ocid="btn-pdf-purchase-row"
              >
                <FileDown size={13} />
              </Button>
            </div>
          )}
          emptyMessage="No purchase orders found"
        />

        {/* Detail panel */}
        {selectedTx && (
          <div
            className="mt-4 bg-card border border-border rounded-md p-4 animate-fade-in"
            data-ocid="purchase-detail-panel"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-sm text-primary font-semibold">
                    {selectedTx.invoiceNumber}
                  </span>
                  <StatusBadge status={selectedTx.status} />
                  <Badge variant="outline" className="text-xs">
                    Purchase
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {selectedTx.createdAt} · Supplier:{" "}
                  <span className="text-foreground">
                    {selectedTx.partyName}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs gap-1"
                  onClick={() => downloadPDF(selectedTx, "purchase-order")}
                  data-ocid="btn-pdf-purchase-detail"
                >
                  <FileDown size={12} /> Save PDF
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs gap-1"
                  onClick={() => setPreviewTx(selectedTx)}
                  data-ocid="btn-print-purchase-detail"
                >
                  <Printer size={12} /> Print PO
                </Button>
              </div>
            </div>
            <table className="data-table w-full mb-3">
              <thead className="bg-muted/40">
                <tr>
                  <th className="data-table-cell data-table-header py-2 text-left">
                    Product
                  </th>
                  <th className="data-table-cell data-table-header py-2 text-right">
                    Qty
                  </th>
                  <th className="data-table-cell data-table-header py-2 text-right">
                    Unit Price
                  </th>
                  <th className="data-table-cell data-table-header py-2 text-right">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {selectedTx.items.map((item) => (
                  <tr
                    key={item.productId}
                    className="border-b border-border/30 break-inside-avoid"
                  >
                    <td className="data-table-cell py-2 text-sm">
                      {item.productName}
                    </td>
                    <td className="data-table-cell py-2 text-right font-mono text-sm">
                      {item.quantity}
                    </td>
                    <td className="data-table-cell py-2 text-right font-mono text-sm">
                      {fmt(item.unitPrice)}
                    </td>
                    <td className="data-table-cell py-2 text-right font-mono text-sm">
                      {fmt(item.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between items-start">
              {selectedTx.notes && (
                <p className="text-xs text-muted-foreground max-w-xs">
                  Notes: {selectedTx.notes}
                </p>
              )}
              <div className="ml-auto w-52 text-sm flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono">{fmt(selectedTx.subtotal)}</span>
                </div>
                {selectedTx.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="font-mono text-destructive">
                      -{fmt(selectedTx.discount)}
                    </span>
                  </div>
                )}
                {selectedTx.tax > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-mono">{fmt(selectedTx.tax)}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold border-t border-border pt-1.5 mt-0.5">
                  <span>Total</span>
                  <span className="font-mono text-primary">
                    {fmt(selectedTx.total)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Paid</span>
                  <span className="font-mono text-accent">
                    {fmt(selectedTx.paid)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Balance</span>
                  <span
                    className={`font-mono ${selectedTx.balance > 0 ? "text-destructive" : "text-accent"}`}
                  >
                    {fmt(selectedTx.balance)}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-muted-foreground"
                onClick={() => setSelectedTx(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
