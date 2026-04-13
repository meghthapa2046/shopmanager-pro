import { l as useStoreContext, r as reactExports, j as jsxRuntimeExports, e as Package, w as PackageSearch, B as Button, P as Printer, D as Download } from "./index-Bjy4sYzg.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { T as TriangleAlert } from "./triangle-alert-DgzYCx01.js";
import "./input-TXb2kPui.js";
import "./search-Bb9tKmJS.js";
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
function getStockStatus(p) {
  if (p.quantity === 0) return "out_of_stock";
  if (p.quantity <= p.lowStockThreshold) return "low_stock";
  return "in_stock";
}
const COLUMNS = [
  {
    key: "sku",
    header: "SKU",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: r.sku })
  },
  { key: "name", header: "Product" },
  { key: "category", header: "Category" },
  { key: "unit", header: "Unit", align: "center" },
  {
    key: "quantity",
    header: "Qty",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: r.quantity === 0 ? "text-destructive font-bold" : r.quantity <= r.lowStockThreshold ? "text-yellow-400 font-bold" : "text-foreground",
        children: r.quantity
      }
    )
  },
  {
    key: "lowStockThreshold",
    header: "Reorder At",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: r.lowStockThreshold })
  },
  {
    key: "purchasePrice",
    header: "Buy Price",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.purchasePrice) })
  },
  {
    key: "salePrice",
    header: "Sale Price",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.salePrice) })
  },
  {
    key: "stockValue",
    header: "Stock Value",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium text-foreground", children: fmt(r.stockValue) })
  },
  {
    key: "stockStatus",
    header: "Status",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: r.stockStatus })
  }
];
function ReportStock() {
  const { products } = useStoreContext();
  const rows = reactExports.useMemo(
    () => products.map((p) => ({
      ...p,
      stockStatus: getStockStatus(p),
      stockValue: p.quantity * p.purchasePrice
    })),
    [products]
  );
  const totalStockValue = rows.reduce((s, r) => s + r.stockValue, 0);
  const lowStockCount = rows.filter(
    (r) => r.stockStatus === "low_stock"
  ).length;
  const outOfStockCount = rows.filter(
    (r) => r.stockStatus === "out_of_stock"
  ).length;
  const summaryCards = [
    {
      label: "Total Products",
      value: String(products.length),
      color: "text-primary",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 16 })
    },
    {
      label: "Total Stock Value",
      value: fmt(totalStockValue),
      color: "text-accent",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PackageSearch, { size: 16 })
    },
    {
      label: "Low Stock Items",
      value: String(lowStockCount),
      color: "text-yellow-400",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16 })
    },
    {
      label: "Out of Stock",
      value: String(outOfStockCount),
      color: "text-destructive",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16 })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Stock Report",
        subtitle: "Full inventory snapshot with stock levels, valuations, and reorder indicators",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Stock" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "h-8 gap-1.5 text-xs",
              onClick: () => window.print(),
              "data-ocid": "btn-print-stock",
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
              "data-ocid": "btn-export-stock",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13 }),
                "Export CSV"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5", children: summaryCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric-card flex flex-col gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: card.color, children: card.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: card.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-xl font-bold font-display ${card.color}`, children: card.value })
    ] }, card.label)) }),
    outOfStockCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-destructive/10 border border-destructive/20 rounded-md p-3 mb-4 flex items-center gap-2 text-sm text-destructive no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 15 }),
      outOfStockCount,
      " product",
      outOfStockCount > 1 ? "s" : "",
      " out of stock — needs immediate restocking."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-3", children: [
        "Product Inventory (",
        products.length,
        " products)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DataTable,
        {
          data: rows,
          columns: COLUMNS,
          searchPlaceholder: "Search by product or SKU...",
          searchKeys: ["name", "sku", "category"],
          pageSize: 15
        }
      )
    ] })
  ] });
}
export {
  ReportStock as default
};
