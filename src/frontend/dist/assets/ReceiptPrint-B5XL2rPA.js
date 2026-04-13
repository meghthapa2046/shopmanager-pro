import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, X, P as Printer } from "./index-Bjy4sYzg.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-DzTT7vUH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 18v-6", key: "17g6i2" }],
  ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }]
];
const FileDown = createLucideIcon("file-down", __iconNode);
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
function getStatusLabel(status) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}
function buildReceiptHTML(tx, docType) {
  const docTitle = docType === "purchase-order" ? "Purchase Order" : docType === "receipt" ? "Payment Receipt" : "Sales Invoice";
  const partyLabel = tx.partyType === "supplier" ? "Supplier" : "Customer";
  const itemsRows = tx.items.map(
    (item) => `
      <tr>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;">${item.productName}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:center;">${item.sku || "—"}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:right;">${item.quantity}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:right;">${fmt(item.unitPrice)}</td>
        <td style="padding:6px 4px;border-bottom:1px solid #ddd;font-family:monospace;text-align:right;font-weight:600;">${fmt(item.total)}</td>
      </tr>`
  ).join("");
  const discountRow = tx.discount > 0 ? `<tr><td style="padding:3px 0;color:#666;">Discount</td><td style="padding:3px 0;font-family:monospace;text-align:right;color:#d32f2f;">-${fmt(tx.discount)}</td></tr>` : "";
  const taxRow = tx.tax > 0 ? `<tr><td style="padding:3px 0;color:#666;">Tax</td><td style="padding:3px 0;font-family:monospace;text-align:right;">${fmt(tx.tax)}</td></tr>` : "";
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
    Printed: ${(/* @__PURE__ */ new Date()).toLocaleString()}
  </div>
</body>
</html>`;
}
function printReceipt(tx, docType = "invoice") {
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
function downloadPDF(tx, docType = "invoice") {
  const html = buildReceiptHTML(tx, docType);
  const win = window.open("", "_blank", "width=400,height=700,scrollbars=yes");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.document.title = tx.invoiceNumber;
    win.print();
  }, 400);
}
function ReceiptPreviewModal({
  transaction,
  onClose,
  docType = "invoice"
}) {
  if (!transaction) return null;
  const partyLabel = transaction.partyType === "supplier" ? "Supplier" : "Customer";
  const docTitle = docType === "purchase-order" ? "Purchase Order" : docType === "receipt" ? "Payment Receipt" : "Sales Invoice";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!transaction, onOpenChange: () => onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm p-0 gap-0 overflow-hidden",
      "data-ocid": "receipt-preview-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { className: "px-4 py-3 border-b border-border bg-card flex-row items-center justify-between space-y-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-sm font-semibold", children: [
            docTitle,
            " Preview"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 w-7 p-0",
              onClick: onClose,
              "aria-label": "Close preview",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-y-auto max-h-[70vh] bg-background p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mx-auto bg-white text-black border border-border rounded-sm shadow-sm",
            style: {
              maxWidth: "80mm",
              fontFamily: "'Courier New', monospace",
              fontSize: "11px",
              lineHeight: "1.5",
              padding: "8mm 6mm"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    textAlign: "center",
                    borderBottom: "2px dashed #000",
                    paddingBottom: "8px",
                    marginBottom: "10px"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          fontSize: "16px",
                          fontWeight: 700,
                          letterSpacing: "0.5px"
                        },
                        children: "ShopManager Pro"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          fontSize: "10px",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          color: "#444",
                          marginTop: "2px"
                        },
                        children: docTitle
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                    fontSize: "10px"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            color: "#666",
                            fontSize: "9px",
                            textTransform: "uppercase"
                          },
                          children: "Invoice #"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: transaction.invoiceNumber }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            color: "#666",
                            fontSize: "9px",
                            textTransform: "uppercase",
                            marginTop: "4px"
                          },
                          children: "Date"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: transaction.createdAt })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "right" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            color: "#666",
                            fontSize: "9px",
                            textTransform: "uppercase"
                          },
                          children: partyLabel
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: transaction.partyName })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "hr",
                {
                  style: {
                    border: "none",
                    borderTop: "1px dashed #000",
                    margin: "8px 0"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "table",
                {
                  style: {
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "10px"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderBottom: "2px solid #000" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "4px 4px 6px",
                            textAlign: "left",
                            fontSize: "9px",
                            textTransform: "uppercase"
                          },
                          children: "Item"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "4px 4px 6px",
                            textAlign: "right",
                            fontSize: "9px",
                            textTransform: "uppercase"
                          },
                          children: "Qty"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "4px 4px 6px",
                            textAlign: "right",
                            fontSize: "9px",
                            textTransform: "uppercase"
                          },
                          children: "Price"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "4px 4px 6px",
                            textAlign: "right",
                            fontSize: "9px",
                            textTransform: "uppercase"
                          },
                          children: "Total"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: transaction.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: {
                            padding: "5px 4px",
                            borderBottom: "1px solid #eee"
                          },
                          children: item.productName
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: {
                            padding: "5px 4px",
                            borderBottom: "1px solid #eee",
                            textAlign: "right",
                            fontFamily: "monospace"
                          },
                          children: item.quantity
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: {
                            padding: "5px 4px",
                            borderBottom: "1px solid #eee",
                            textAlign: "right",
                            fontFamily: "monospace"
                          },
                          children: fmt(item.unitPrice)
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: {
                            padding: "5px 4px",
                            borderBottom: "1px solid #eee",
                            textAlign: "right",
                            fontFamily: "monospace",
                            fontWeight: 600
                          },
                          children: fmt(item.total)
                        }
                      )
                    ] }, item.productId)) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "hr",
                {
                  style: {
                    border: "none",
                    borderTop: "1px dashed #000",
                    margin: "8px 0"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", fontSize: "11px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", color: "#666" }, children: "Subtotal" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      style: {
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace"
                      },
                      children: fmt(transaction.subtotal)
                    }
                  )
                ] }),
                transaction.discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", color: "#666" }, children: "Discount" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "td",
                    {
                      style: {
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace",
                        color: "#d32f2f"
                      },
                      children: [
                        "-",
                        fmt(transaction.discount)
                      ]
                    }
                  )
                ] }),
                transaction.tax > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", color: "#666" }, children: "Tax" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      style: {
                        padding: "3px 0",
                        textAlign: "right",
                        fontFamily: "monospace"
                      },
                      children: fmt(transaction.tax)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    style: {
                      borderTop: "2px solid #000",
                      fontWeight: 700,
                      fontSize: "13px"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { paddingTop: "6px" }, children: "TOTAL" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: {
                            paddingTop: "6px",
                            textAlign: "right",
                            fontFamily: "monospace"
                          },
                          children: fmt(transaction.total)
                        }
                      )
                    ]
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    marginTop: "10px",
                    borderTop: "1px dashed #000",
                    paddingTop: "8px"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", fontSize: "11px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", color: "#444" }, children: "Amount Paid" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            style: {
                              padding: "3px 0",
                              textAlign: "right",
                              fontFamily: "monospace",
                              color: "#2e7d32",
                              fontWeight: 600
                            },
                            children: fmt(transaction.paid)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", color: "#444" }, children: "Balance Due" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            style: {
                              padding: "3px 0",
                              textAlign: "right",
                              fontFamily: "monospace",
                              color: transaction.balance > 0 ? "#d32f2f" : "#2e7d32",
                              fontWeight: 600
                            },
                            children: fmt(transaction.balance)
                          }
                        )
                      ] })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "6px", fontSize: "10px" }, children: [
                      "Status:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            display: "inline-block",
                            padding: "1px 6px",
                            border: "1.5px solid #000",
                            fontSize: "9px",
                            textTransform: "uppercase",
                            fontWeight: 700
                          },
                          children: getStatusLabel(transaction.status)
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    textAlign: "center",
                    marginTop: "12px",
                    fontSize: "9px",
                    color: "#555",
                    borderTop: "1px dashed #000",
                    paddingTop: "8px"
                  },
                  children: [
                    "Thank you for your business!",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "ShopManager Pro"
                  ]
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 px-4 py-3 border-t border-border bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: onClose,
              "data-ocid": "receipt-btn-close",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => downloadPDF(transaction, docType),
              "data-ocid": "receipt-btn-pdf",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { size: 13 }),
                " Save PDF"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => printReceipt(transaction, docType),
              "data-ocid": "receipt-btn-print",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
                " Print Receipt"
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  Eye as E,
  FileDown as F,
  ReceiptPreviewModal as R,
  downloadPDF as d
};
