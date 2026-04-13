import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, T as TrendingUp, d as ShoppingCart, w as PackageSearch } from "./index-Bjy4sYzg.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { A as ArrowRight } from "./arrow-right-D-LZDouc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode);
const reportCards = [
  {
    title: "Sales Report",
    description: "Track all sales transactions, revenue, discounts, and returns with date-range filtering.",
    href: "/reports/sales",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 22 }),
    color: "text-accent",
    metrics: ["Total Revenue", "Transactions", "Discounts", "Returns"]
  },
  {
    title: "Purchase Report",
    description: "Analyze purchase orders, supplier payments, and procurement costs over any period.",
    href: "/reports/purchases",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 22 }),
    color: "text-blue-400",
    metrics: ["Total Cost", "PO Count", "Discounts", "Returns"]
  },
  {
    title: "Stock Report",
    description: "Full inventory snapshot: stock levels, valuations, low-stock alerts, and reorder status.",
    href: "/reports/stock",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PackageSearch, { size: 22 }),
    color: "text-yellow-400",
    metrics: ["Total Products", "Stock Value", "Low Stock", "Out of Stock"]
  },
  {
    title: "Profit & Loss",
    description: "Comprehensive P&L statement with gross profit, operating expenses, and net profit/loss.",
    href: "/reports/profit-loss",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 22 }),
    color: "text-primary",
    metrics: ["Revenue", "COGS", "Gross Profit", "Net Profit/Loss"]
  }
];
function Reports() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Reports Hub",
        subtitle: "Comprehensive analytics and reporting for all business operations",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: reportCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: card.href,
        "data-ocid": `report-card-${card.title.toLowerCase().replace(/\s+/g, "-")}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric-card group cursor-pointer hover:border-primary/40 hover:shadow-md transition-all duration-200 h-full flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `p-2.5 rounded-lg bg-muted/60 ${card.color} flex-shrink-0`,
                  children: card.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground text-base leading-tight", children: card.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: card.description })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ArrowRight,
              {
                size: 16,
                className: "text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: card.metrics.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-muted/40 rounded px-2.5 py-1.5 text-xs text-muted-foreground font-medium",
              children: m
            },
            m
          )) })
        ] })
      },
      card.href
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 p-4 rounded-md border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Tip:" }),
      " Use the",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "Print" }),
      " button on any report page to generate a print-ready version, or",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "Export CSV" }),
      " to download the data."
    ] }) })
  ] });
}
export {
  Reports as default
};
