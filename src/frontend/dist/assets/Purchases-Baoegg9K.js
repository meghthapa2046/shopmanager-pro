import { l as useStoreContext, u as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, P as Printer } from "./index-Bjy4sYzg.js";
import { B as Badge } from "./badge-DPOCtPtf.js";
import { I as Input } from "./input-TXb2kPui.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { R as ReceiptPreviewModal, E as Eye, F as FileDown, d as downloadPDF } from "./ReceiptPrint-B5XL2rPA.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { P as Plus } from "./plus-BYg1Kgn-.js";
import "./search-Bb9tKmJS.js";
import "./dialog-DzTT7vUH.js";
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
const columns = [
  {
    key: "invoiceNumber",
    header: "PO #",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: r.invoiceNumber })
  },
  { key: "createdAt", header: "Date" },
  { key: "partyName", header: "Supplier" },
  {
    key: "items",
    header: "Items",
    align: "center",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: r.items.length })
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.total) })
  },
  {
    key: "paid",
    header: "Paid",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.paid) })
  },
  {
    key: "balance",
    header: "Balance",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `font-mono ${r.balance > 0 ? "text-destructive" : "text-accent"}`,
        children: fmt(r.balance)
      }
    )
  },
  {
    key: "status",
    header: "Status",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: r.status })
  }
];
function Purchases() {
  const store = useStoreContext();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [selectedTx, setSelectedTx] = reactExports.useState(null);
  const [previewTx, setPreviewTx] = reactExports.useState(null);
  const purchases = reactExports.useMemo(() => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ReceiptPreviewModal,
      {
        transaction: previewTx,
        onClose: () => setPreviewTx(null),
        docType: "purchase-order"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PageHeader,
        {
          title: "Purchases",
          subtitle: `${purchases.length} purchase orders`,
          breadcrumbs: [
            { label: "Dashboard", href: "/dashboard" },
            { label: "Purchases" }
          ],
          actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => navigate({ to: "/purchases/new" }),
              "data-ocid": "btn-new-purchase",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                " New Purchase"
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-4 bg-card border border-border rounded-md p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium whitespace-nowrap", children: "Status:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: statusFilter,
              onValueChange: (v) => setStatusFilter(v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    "data-ocid": "filter-status-purchases",
                    className: "h-8 w-36 text-xs border-border bg-muted/40",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "pending", children: "Pending" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "completed", children: "Completed" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cancelled", children: "Cancelled" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "From:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "date",
              value: dateFrom,
              onChange: (e) => setDateFrom(e.target.value),
              className: "h-8 text-xs w-36 bg-muted/40 border-border",
              "data-ocid": "filter-date-from-purchases"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "To:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "date",
              value: dateTo,
              onChange: (e) => setDateTo(e.target.value),
              className: "h-8 text-xs w-36 bg-muted/40 border-border",
              "data-ocid": "filter-date-to-purchases"
            }
          )
        ] }),
        (statusFilter !== "all" || dateFrom || dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "h-8 text-xs text-muted-foreground",
            onClick: () => {
              setStatusFilter("all");
              setDateFrom("");
              setDateTo("");
            },
            children: "Clear filters"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4", children: [
        {
          label: "Orders",
          value: String(purchases.length),
          highlight: false
        },
        {
          label: "Total Amount",
          value: fmt(totalAmount),
          highlight: false
        },
        { label: "Total Paid", value: fmt(totalPaid), highlight: false },
        {
          label: "Outstanding",
          value: fmt(totalBalance),
          highlight: totalBalance > 0
        }
      ].map(({ label, value, highlight }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-md px-3 py-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `font-mono text-sm font-semibold mt-0.5 ${highlight ? "text-destructive" : "text-foreground"}`,
                children: value
              }
            )
          ]
        },
        label
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DataTable,
        {
          data: purchases,
          columns,
          searchKeys: ["invoiceNumber", "partyName"],
          searchPlaceholder: "Search by PO# or supplier...",
          pageSize: 15,
          actions: (row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
                onClick: () => setSelectedTx(row),
                "aria-label": "View order",
                "data-ocid": "btn-view-purchase",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 13 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
                onClick: () => setPreviewTx(row),
                "aria-label": "Print purchase order",
                "data-ocid": "btn-print-purchase-row",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
                onClick: () => downloadPDF(row, "purchase-order"),
                "aria-label": "Download PDF",
                "data-ocid": "btn-pdf-purchase-row",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { size: 13 })
              }
            )
          ] }),
          emptyMessage: "No purchase orders found"
        }
      ),
      selectedTx && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mt-4 bg-card border border-border rounded-md p-4 animate-fade-in",
          "data-ocid": "purchase-detail-panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-primary font-semibold", children: selectedTx.invoiceNumber }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: selectedTx.status }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "Purchase" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  selectedTx.createdAt,
                  " · Supplier:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: selectedTx.partyName })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 text-xs gap-1",
                    onClick: () => downloadPDF(selectedTx, "purchase-order"),
                    "data-ocid": "btn-pdf-purchase-detail",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { size: 12 }),
                      " Save PDF"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 text-xs gap-1",
                    onClick: () => setPreviewTx(selectedTx),
                    "data-ocid": "btn-print-purchase-detail",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 12 }),
                      " Print PO"
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "data-table w-full mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2 text-left", children: "Product" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2 text-right", children: "Qty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2 text-right", children: "Unit Price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2 text-right", children: "Total" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: selectedTx.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/30 break-inside-avoid",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2 text-sm", children: item.productName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2 text-right font-mono text-sm", children: item.quantity }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2 text-right font-mono text-sm", children: fmt(item.unitPrice) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2 text-right font-mono text-sm", children: fmt(item.total) })
                  ]
                },
                item.productId
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
              selectedTx.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground max-w-xs", children: [
                "Notes: ",
                selectedTx.notes
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto w-52 text-sm flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(selectedTx.subtotal) })
                ] }),
                selectedTx.discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Discount" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-destructive", children: [
                    "-",
                    fmt(selectedTx.discount)
                  ] })
                ] }),
                selectedTx.tax > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tax" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(selectedTx.tax) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold border-t border-border pt-1.5 mt-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary", children: fmt(selectedTx.total) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Paid" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-accent", children: fmt(selectedTx.paid) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Balance" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-mono ${selectedTx.balance > 0 ? "text-destructive" : "text-accent"}`,
                      children: fmt(selectedTx.balance)
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "h-7 text-xs text-muted-foreground",
                onClick: () => setSelectedTx(null),
                children: "Close"
              }
            ) })
          ]
        }
      )
    ] })
  ] });
}
export {
  Purchases as default
};
