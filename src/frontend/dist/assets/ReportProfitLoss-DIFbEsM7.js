import { l as useStoreContext, r as reactExports, j as jsxRuntimeExports, B as Button, P as Printer, D as Download, T as TrendingUp } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { T as TrendingDown } from "./trending-down-BqDnNYre.js";
function fmt(n) {
  return `$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
function ReportProfitLoss() {
  const { transactions, expenses } = useStoreContext();
  const [fromDate, setFromDate] = reactExports.useState("2024-04-01");
  const [toDate, setToDate] = reactExports.useState("2024-04-30");
  const data = reactExports.useMemo(() => {
    const inRange = (d) => d >= fromDate && d <= toDate;
    const sales = transactions.filter(
      (t) => t.type === "sale" && t.status === "completed" && inRange(t.createdAt)
    );
    const saleReturns = transactions.filter(
      (t) => t.type === "sale_return" && t.status === "completed" && inRange(t.createdAt)
    );
    const purchases = transactions.filter(
      (t) => t.type === "purchase" && t.status === "completed" && inRange(t.createdAt)
    );
    const totalRevenue = sales.reduce((s, t) => s + t.total, 0);
    const totalReturns = saleReturns.reduce((s, t) => s + t.total, 0);
    const netRevenue = totalRevenue - totalReturns;
    const cogs = purchases.reduce((s, t) => s + t.total, 0);
    const grossProfit = netRevenue - cogs;
    const periodExpenses = expenses.filter((e) => inRange(e.date));
    const expenseByCategory = periodExpenses.reduce(
      (acc, e) => {
        acc[e.category] = (acc[e.category] ?? 0) + e.amount;
        return acc;
      },
      {}
    );
    const totalExpenses = periodExpenses.reduce((s, e) => s + e.amount, 0);
    const netProfit = grossProfit - totalExpenses;
    const rows = [
      { label: "REVENUE", amount: 0, type: "section" },
      {
        label: "Gross Sales Revenue",
        amount: totalRevenue,
        type: "income",
        indent: true
      },
      {
        label: "Less: Sales Returns",
        amount: totalReturns,
        type: "expense",
        indent: true
      },
      { label: "Net Revenue", amount: netRevenue, type: "subtotal" },
      { label: "COST OF GOODS SOLD", amount: 0, type: "section" },
      {
        label: "Total Purchase Cost",
        amount: cogs,
        type: "expense",
        indent: true
      },
      { label: "Gross Profit", amount: grossProfit, type: "subtotal" },
      { label: "OPERATING EXPENSES", amount: 0, type: "section" },
      ...Object.entries(expenseByCategory).map(([cat, amt]) => ({
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        amount: amt,
        type: "expense",
        indent: true
      })),
      {
        label: "Total Operating Expenses",
        amount: totalExpenses,
        type: "expense"
      },
      { label: "NET PROFIT / LOSS", amount: netProfit, type: "net" }
    ];
    return { rows, netProfit, grossProfit, netRevenue, totalExpenses, cogs };
  }, [transactions, expenses, fromDate, toDate]);
  const isProfit = data.netProfit >= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Profit & Loss Statement",
        subtitle: "Income, cost of goods, and operating expenses overview",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: "Profit & Loss" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "h-8 gap-1.5 text-xs",
              onClick: () => window.print(),
              "data-ocid": "btn-print-pl",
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
              "data-ocid": "btn-export-pl",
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
            htmlFor: "pl-from",
            className: "text-xs text-muted-foreground whitespace-nowrap",
            children: "From"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "pl-from",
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
            htmlFor: "pl-to",
            className: "text-xs text-muted-foreground whitespace-nowrap",
            children: "To"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "pl-to",
            type: "date",
            value: toDate,
            onChange: (e) => setToDate(e.target.value),
            className: "h-8 text-xs w-36 bg-muted/40 border-border",
            "data-ocid": "filter-to-date"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `mb-5 rounded-md border p-4 flex items-center gap-4 ${isProfit ? "bg-accent/10 border-accent/30" : "bg-destructive/10 border-destructive/30"}`,
        "data-ocid": "pl-net-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-2.5 rounded-lg ${isProfit ? "bg-accent/20" : "bg-destructive/20"}`,
              children: isProfit ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 24, className: "text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { size: 24, className: "text-destructive" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-medium", children: [
              "Net ",
              isProfit ? "Profit" : "Loss"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: `text-3xl font-bold font-display ${isProfit ? "text-accent" : "text-destructive"}`,
                children: [
                  isProfit ? "+" : "-",
                  fmt(data.netProfit)
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "For period ",
              fromDate,
              " — ",
              toDate
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:grid grid-cols-3 gap-4 text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Net Revenue" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground", children: fmt(data.netRevenue) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total COGS" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground", children: fmt(data.cogs) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Expenses" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground", children: fmt(data.totalExpenses) })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-md overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "data-table min-w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header border-b border-border py-2.5", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header border-b border-border py-2.5 text-right", children: "Amount" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: data.rows.map((row) => {
        if (row.type === "section") {
          return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 2,
              className: "data-table-cell py-2 text-xs font-bold text-muted-foreground uppercase tracking-widest",
              children: row.label
            }
          ) }, row.label);
        }
        if (row.type === "net") {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: isProfit ? "bg-accent/10" : "bg-destructive/10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-3 font-bold text-foreground text-base", children: row.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    className: `data-table-cell py-3 text-right font-bold text-2xl font-display ${isProfit ? "text-accent" : "text-destructive"}`,
                    children: [
                      isProfit ? "+" : "-",
                      fmt(row.amount)
                    ]
                  }
                )
              ]
            },
            row.label
          );
        }
        if (row.type === "subtotal") {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2.5 font-semibold text-foreground", children: row.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2.5 text-right font-semibold font-mono text-foreground", children: fmt(row.amount) })
          ] }, row.label);
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-card odd:bg-muted/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "data-table-cell py-2.5 text-sm", children: [
            row.indent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-4 text-muted-foreground/40 text-xs", children: "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: row.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "td",
            {
              className: `data-table-cell py-2.5 text-right text-sm font-mono ${row.type === "expense" ? "text-destructive" : "text-accent"}`,
              children: [
                row.type === "expense" ? "-" : "+",
                fmt(row.amount)
              ]
            }
          )
        ] }, row.label);
      }) })
    ] }) })
  ] });
}
export {
  ReportProfitLoss as default
};
