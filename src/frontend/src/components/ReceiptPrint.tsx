import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FileDown, Printer, X } from "lucide-react";
import type { Transaction } from "../types";

interface ReceiptPrintProps {
  transaction: Transaction | null;
  onClose: () => void;
  docType?: "invoice" | "purchase-order" | "receipt";
}

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

function getStatusLabel(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function buildReceiptHTML(
  tx: Transaction,
  docType: "invoice" | "purchase-order" | "receipt",
) {
  const docTitle =
    docType === "purchase-order"
      ? "Purchase Order"
      : docType === "receipt"
        ? "Payment Receipt"
        : "Sales Invoice";
  const partyLabel = tx.partyType === "supplier" ? "Supplier" : "Customer";
  const itemsRows = tx.items
    .map(
      (item) => `
      <tr>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;">${item.productName}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:center;">${item.sku || "—"}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:right;">${item.quantity}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:right;">${fmt(item.unitPrice)}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:right;font-weight:600;">${fmt(item.total)}</td>
      </tr>`,
    )
    .join("");

  const discountRow =
    tx.discount > 0
      ? `<tr><td style="padding:3px 0;color:#666;">Discount</td><td style="padding:3px 0;font-family:monospace;text-align:right;color:#d32f2f;">-${fmt(tx.discount)}</td></tr>`
      : "";
  const taxRow =
    tx.tax > 0
      ? `<tr><td style="padding:3px 0;color:#666;">Tax</td><td style="padding:3px 0;font-family:monospace;text-align:right;">${fmt(tx.tax)}</td></tr>`
      : "";
  const balanceStyle = tx.balance > 0 ? "color:#d32f2f;" : "color:#2e7d32;";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${docTitle} — ${tx.invoiceNumber}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Courier New', Courier, monospace;
      font-size: 11px;
      color: #000;
      background: #fff;
      max-width: 80mm;
      margin: 0 auto;
      padding: 8mm 6mm;
      line-height: 1.4;
    }
    .header { text-align: center; border-bottom: 2px dashed #000; padding-bottom: 8px; margin-bottom: 10px; }
    .shop-name { font-size: 16px; font-weight: 700; letter-spacing: 0.5px; }
    .doc-type { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #444; margin-top: 2px; }
    .meta { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 10px; }
    .meta-col { display: flex; flex-direction: column; gap: 2px; }
    .meta-label { color: #666; font-size: 9px; text-transform: uppercase; }
    .divider { border: none; border-top: 1px dashed #000; margin: 8px 0; }
    table { width: 100%; border-collapse: collapse; font-size: 10px; }
    thead tr { border-bottom: 2px solid #000; }
    thead th { padding: 4px 4px 6px; text-align: left; font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px; }
    thead th:not(:first-child) { text-align: right; }
    .totals-table { width: 100%; border-collapse: collapse; font-size: 11px; margin-top: 8px; }
    .totals-table td { padding: 3px 0; }
    .totals-table td:last-child { text-align: right; font-family: monospace; }
    .total-row { border-top: 2px solid #000; font-weight: 700; font-size: 13px; }
    .total-row td { padding-top: 6px; }
    .payment-section { margin-top: 10px; border-top: 1px dashed #000; padding-top: 8px; }
    .status-badge {
      display: inline-block; padding: 2px 8px; font-size: 9px;
      text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;
      border: 1.5px solid #000; border-radius: 2px; margin-top: 2px;
    }
    .footer { text-align: center; margin-top: 12px; font-size: 9px; color: #555; border-top: 1px dashed #000; padding-top: 8px; }
    @media print {
      body { padding: 4mm 4mm; }
      @page { size: 80mm auto; margin: 0; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="shop-name">ShopManager Pro</div>
    <div class="doc-type">${docTitle}</div>
  </div>
  <div class="meta">
    <div class="meta-col">
      <span class="meta-label">Invoice #</span>
      <strong>${tx.invoiceNumber}</strong>
      <span class="meta-label" style="margin-top:4px;">Date</span>
      <span>${tx.createdAt}</span>
    </div>
    <div class="meta-col" style="text-align:right;">
      <span class="meta-label">${partyLabel}</span>
      <strong>${tx.partyName}</strong>
      ${tx.notes ? `<span class="meta-label" style="margin-top:4px;">Notes</span><span>${tx.notes}</span>` : ""}
    </div>
  </div>
  <hr class="divider"/>
  <table>
    <thead>
      <tr>
        <th style="text-align:left;">Item</th>
        <th>SKU</th>
        <th style="text-align:right;">Qty</th>
        <th style="text-align:right;">Price</th>
        <th style="text-align:right;">Total</th>
      </tr>
    </thead>
    <tbody>${itemsRows}</tbody>
  </table>
  <hr class="divider"/>
  <table class="totals-table">
    <tr><td style="color:#666;">Subtotal</td><td>${fmt(tx.subtotal)}</td></tr>
    ${discountRow}
    ${taxRow}
    <tr class="total-row"><td>TOTAL</td><td>${fmt(tx.total)}</td></tr>
  </table>
  <div class="payment-section">
    <table class="totals-table">
      <tr><td style="color:#444;">Amount Paid</td><td style="color:#2e7d32;font-weight:600;">${fmt(tx.paid)}</td></tr>
      <tr><td style="color:#444;">Balance Due</td><td style="${balanceStyle}font-weight:600;">${fmt(tx.balance)}</td></tr>
    </table>
    <div style="margin-top:6px;">
      Status: <span class="status-badge">${getStatusLabel(tx.status)}</span>
    </div>
  </div>
  <div class="footer">
    Thank you for your business!<br/>
    ShopManager Pro — Powered by caffeine.ai<br/>
    Printed: ${new Date().toLocaleString()}
  </div>
</body>
</html>`;
}

export function printReceipt(
  tx: Transaction,
  docType: "invoice" | "purchase-order" | "receipt" = "invoice",
) {
  const html = buildReceiptHTML(tx, docType);
  const win = window.open("", "_blank", "width=400,height=700,scrollbars=yes");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
  }, 400);
}

export function downloadPDF(
  tx: Transaction,
  docType: "invoice" | "purchase-order" | "receipt" = "invoice",
) {
  const html = buildReceiptHTML(tx, docType);
  const win = window.open("", "_blank", "width=400,height=700,scrollbars=yes");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
  // Set document.title so the browser's Save-as-PDF dialog suggests the invoice number as filename
  setTimeout(() => {
    win.document.title = tx.invoiceNumber;
    win.print();
  }, 400);
}

export function ReceiptPreviewModal({
  transaction,
  onClose,
  docType = "invoice",
}: ReceiptPrintProps) {
  if (!transaction) return null;

  const partyLabel =
    transaction.partyType === "supplier" ? "Supplier" : "Customer";
  const docTitle =
    docType === "purchase-order"
      ? "Purchase Order"
      : docType === "receipt"
        ? "Payment Receipt"
        : "Sales Invoice";

  return (
    <Dialog open={!!transaction} onOpenChange={() => onClose()}>
      <DialogContent
        className="max-w-sm p-0 gap-0 overflow-hidden"
        data-ocid="receipt-preview-modal"
      >
        <DialogHeader className="px-4 py-3 border-b border-border bg-card flex-row items-center justify-between space-y-0">
          <DialogTitle className="text-sm font-semibold">
            {docTitle} Preview
          </DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={onClose}
            aria-label="Close preview"
          >
            <X size={14} />
          </Button>
        </DialogHeader>

        {/* Receipt preview area */}
        <div className="overflow-y-auto max-h-[70vh] bg-background p-4">
          <div
            className="mx-auto bg-white text-black border border-border rounded-sm shadow-sm"
            style={{
              maxWidth: "80mm",
              fontFamily: "'Courier New', monospace",
              fontSize: "11px",
              lineHeight: "1.5",
              padding: "8mm 6mm",
            }}
          >
            {/* Header */}
            <div
              style={{
                textAlign: "center",
                borderBottom: "2px dashed #000",
                paddingBottom: "8px",
                marginBottom: "10px",
              }}
            >
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                }}
              >
                ShopManager Pro
              </div>
              <div
                style={{
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: "#444",
                  marginTop: "2px",
                }}
              >
                {docTitle}
              </div>
            </div>

            {/* Meta */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
                fontSize: "10px",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#666",
                    fontSize: "9px",
                    textTransform: "uppercase",
                  }}
                >
                  Invoice #
                </div>
                <strong>{transaction.invoiceNumber}</strong>
                <div
                  style={{
                    color: "#666",
                    fontSize: "9px",
                    textTransform: "uppercase",
                    marginTop: "4px",
                  }}
                >
                  Date
                </div>
                <div>{transaction.createdAt}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    color: "#666",
                    fontSize: "9px",
                    textTransform: "uppercase",
                  }}
                >
                  {partyLabel}
                </div>
                <strong>{transaction.partyName}</strong>
              </div>
            </div>

            <hr
              style={{
                border: "none",
                borderTop: "1px dashed #000",
                margin: "8px 0",
              }}
            />

            {/* Items */}
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "10px",
              }}
            >
              <thead>
                <tr style={{ borderBottom: "2px solid #000" }}>
                  <th
                    style={{
                      padding: "4px 4px 6px",
                      textAlign: "left",
                      fontSize: "9px",
                      textTransform: "uppercase",
                    }}
                  >
                    Item
                  </th>
                  <th
                    style={{
                      padding: "4px 4px 6px",
                      textAlign: "right",
                      fontSize: "9px",
                      textTransform: "uppercase",
                    }}
                  >
                    Qty
                  </th>
                  <th
                    style={{
                      padding: "4px 4px 6px",
                      textAlign: "right",
                      fontSize: "9px",
                      textTransform: "uppercase",
                    }}
                  >
                    Price
                  </th>
                  <th
                    style={{
                      padding: "4px 4px 6px",
                      textAlign: "right",
                      fontSize: "9px",
                      textTransform: "uppercase",
                    }}
                  >
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {transaction.items.map((item) => (
                  <tr key={item.productId}>
                    <td
                      style={{
                        padding: "5px 4px",
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      {item.productName}
                    </td>
                    <td
                      style={{
                        padding: "5px 4px",
                        borderBottom: "1px solid #eee",
                        textAlign: "right",
                        fontFamily: "monospace",
                      }}
                    >
                      {item.quantity}
                    </td>
                    <td
                      style={{
                        padding: "5px 4px",
                        borderBottom: "1px solid #eee",
                        textAlign: "right",
                        fontFamily: "monospace",
                      }}
                    >
                      {fmt(item.unitPrice)}
                    </td>
                    <td
                      style={{
                        padding: "5px 4px",
                        borderBottom: "1px solid #eee",
                        textAlign: "right",
                        fontFamily: "monospace",
                        fontWeight: 600,
                      }}
                    >
                      {fmt(item.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <hr
              style={{
                border: "none",
                borderTop: "1px dashed #000",
                margin: "8px 0",
              }}
            />

            {/* Totals */}
            <table style={{ width: "100%", fontSize: "11px" }}>
              <tbody>
                <tr>
                  <td style={{ padding: "3px 0", color: "#666" }}>Subtotal</td>
                  <td
                    style={{
                      padding: "3px 0",
                      textAlign: "right",
                      fontFamily: "monospace",
                    }}
                  >
                    {fmt(transaction.subtotal)}
                  </td>
                </tr>
                {transaction.discount > 0 && (
                  <tr>
                    <td style={{ padding: "3px 0", color: "#666" }}>
                      Discount
                    </td>
                    <td
                      style={{
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace",
                        color: "#d32f2f",
                      }}
                    >
                      -{fmt(transaction.discount)}
                    </td>
                  </tr>
                )}
                {transaction.tax > 0 && (
                  <tr>
                    <td style={{ padding: "3px 0", color: "#666" }}>Tax</td>
                    <td
                      style={{
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace",
                      }}
                    >
                      {fmt(transaction.tax)}
                    </td>
                  </tr>
                )}
                <tr
                  style={{
                    borderTop: "2px solid #000",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  <td style={{ paddingTop: "6px" }}>TOTAL</td>
                  <td
                    style={{
                      paddingTop: "6px",
                      textAlign: "right",
                      fontFamily: "monospace",
                    }}
                  >
                    {fmt(transaction.total)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Payment */}
            <div
              style={{
                marginTop: "10px",
                borderTop: "1px dashed #000",
                paddingTop: "8px",
              }}
            >
              <table style={{ width: "100%", fontSize: "11px" }}>
                <tbody>
                  <tr>
                    <td style={{ padding: "3px 0", color: "#444" }}>
                      Amount Paid
                    </td>
                    <td
                      style={{
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace",
                        color: "#2e7d32",
                        fontWeight: 600,
                      }}
                    >
                      {fmt(transaction.paid)}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "3px 0", color: "#444" }}>
                      Balance Due
                    </td>
                    <td
                      style={{
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace",
                        color: transaction.balance > 0 ? "#d32f2f" : "#2e7d32",
                        fontWeight: 600,
                      }}
                    >
                      {fmt(transaction.balance)}
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ marginTop: "6px", fontSize: "10px" }}>
                Status:{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "1px 6px",
                    border: "1.5px solid #000",
                    fontSize: "9px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                  }}
                >
                  {getStatusLabel(transaction.status)}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                textAlign: "center",
                marginTop: "12px",
                fontSize: "9px",
                color: "#555",
                borderTop: "1px dashed #000",
                paddingTop: "8px",
              }}
            >
              Thank you for your business!
              <br />
              ShopManager Pro
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-border bg-card">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs"
            onClick={onClose}
            data-ocid="receipt-btn-close"
          >
            Cancel
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs"
            onClick={() => downloadPDF(transaction, docType)}
            data-ocid="receipt-btn-pdf"
          >
            <FileDown size={13} /> Save PDF
          </Button>
          <Button
            size="sm"
            className="gap-1.5 text-xs"
            onClick={() => printReceipt(transaction, docType)}
            data-ocid="receipt-btn-print"
          >
            <Printer size={13} /> Print Receipt
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
