import { l as useStoreContext, r as reactExports, j as jsxRuntimeExports, d as ShoppingCart, e as Package, B as Button, P as Printer, D as Download, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { R as RotateCcw } from "./rotate-ccw-DboqOoQT.js";
import "./search-Bb9tKmJS.js";
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
const COLUMNS = [
  {
    key: "invoiceNumber",
    header: "PO / Ref #",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: r.invoiceNumber })
  },
  { key: "createdAt", header: "Date" },
  { key: "partyName", header: "Supplier" },
  {
    key: "type",
    header: "Type",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium capitalize", children: r.type.replace("_", " ") })
  },
  {
    key: "subtotal",
    header: "Subtotal",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.subtotal) })
  },
  {
    key: "discount",
    header: "Discount",
    align: "right",
    render: (r) => r.discount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-mono", children: [
      "-",
      fmt(r.discount)
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" })
  },
  {
    key: "total",
    header: "Total",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: fmt(r.total) })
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
    render: (r) => r.balance > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive font-medium font-mono", children: fmt(r.balance) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs", children: "Cleared" })
  },
  {
    key: "status",
    header: "Status",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: r.status })
  }
];
function ReportPurchases() {
  const { transactions } = useStoreContext();
  const [fromDate, setFromDate] = reactExports.useState("2024-04-01");
  const [toDate, setToDate] = reactExports.useState("2024-04-30");
  const [statusFilter, setStatusFilter] = reactExports.useState(
    "all"
  );
  const filtered = reactExports.useMemo(() => {
    return transactions.filter((t) => {
      const isPurchaseType = t.type === "purchase" || t.type === "purchase_return";
      const inRange = t.createdAt >= fromDate && t.createdAt <= toDate;
      const statusMatch = statusFilter === "all" || t.status === statusFilter;
      return isPurchaseType && inRange && statusMatch;
    });
  }, [transactions, fromDate, toDate, statusFilter]);
  const completedPurchases = filtered.filter(
    (t) => t.type === "purchase" && t.status === "completed"
  );
  const totalCost = completedPurchases.reduce((s, t) => s + t.total, 0);
  const totalDiscounts = filtered.reduce((s, t) => s + t.discount, 0);
  const totalReturns = filtered.filter((t) => t.type === "purchase_return").reduce((s, t) => s + t.total, 0);
  const summaryCards = [
    {
      label: "Total Purchases",
      value: String(completedPurchases.length),
      suffix: "orders",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 16 }),
      color: "text-blue-400"
    },
    {
      label: "Total Cost",
      value: fmt(totalCost),
      suffix: "",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 16 }),
      color: "text-blue-400"
    },
    {
      label: "Total Discounts",
      value: fmt(totalDiscounts),
      suffix: "",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 16 }),
      color: "text-accent"
    },
    {
      label: "Total Returns",
      value: fmt(totalReturns),
      suffix: "",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 16 }),
      color: "text-destructive"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Purchase Report",
        subtitle: "Purchase orders, supplier costs, and procurement analytics",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Purchases" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "h-8 gap-1.5 text-xs",
              onClick: () => window.print(),
              "data-ocid": "btn-print-purchases",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
                "Print"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "h-8 gap-1.5 text-xs",
              "data-ocid": "btn-export-purchases",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13 }),
                "Export CSV"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 mb-5 no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "pur-from",
            className: "text-xs text-muted-foreground whitespace-nowrap",
            children: "From"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "pur-from",
            type: "date",
            value: fromDate,
            onChange: (e) => setFromDate(e.target.value),
            className: "h-8 text-xs w-36 bg-muted/40 border-border",
            "data-ocid": "filter-from-date"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "pur-to",
            className: "text-xs text-muted-foreground whitespace-nowrap",
            children: "To"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "pur-to",
            type: "date",
            value: toDate,
            onChange: (e) => setToDate(e.target.value),
            className: "h-8 text-xs w-36 bg-muted/40 border-border",
            "data-ocid": "filter-to-date"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: statusFilter,
          onValueChange: (v) => setStatusFilter(v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "h-8 w-36 text-xs bg-muted/40 border-border",
                "data-ocid": "filter-status",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Status" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Statuses" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "completed", children: "Completed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "pending", children: "Pending" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cancelled", children: "Cancelled" })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5", children: summaryCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric-card flex flex-col gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: card.color, children: card.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: card.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-xl font-bold font-display ${card.color}`, children: [
        card.value,
        card.suffix && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground ml-1", children: card.suffix })
      ] })
    ] }, card.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-3", children: [
        "Purchase Orders (",
        filtered.length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DataTable,
        {
          data: filtered,
          columns: COLUMNS,
          searchPlaceholder: "Search by PO# or supplier...",
          searchKeys: ["invoiceNumber", "partyName"],
          pageSize: 10
        }
      )
    ] })
  ] });
}
export {
  ReportPurchases as default
};
