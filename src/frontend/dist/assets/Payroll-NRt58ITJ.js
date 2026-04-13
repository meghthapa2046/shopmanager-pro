import { c as createLucideIcon, l as useStoreContext, r as reactExports, j as jsxRuntimeExports, _ as Wallet, B as Button, P as Printer, D as Download, v as cn, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, t as ue } from "./index-Bjy4sYzg.js";
import { B as Badge } from "./badge-DPOCtPtf.js";
import { I as Input } from "./input-TXb2kPui.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-CDwY2xsN.js";
import { S as Search } from "./search-Bb9tKmJS.js";
import { C as CircleCheck } from "./circle-check-D7DyQFMI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const MONTH_OPTIONS = [
  { value: "2024-04", label: "April 2024" },
  { value: "2024-03", label: "March 2024" },
  { value: "2024-02", label: "February 2024" }
];
const STATUS_CONFIG = {
  paid: {
    label: "Paid",
    variant: "default",
    icon: CircleCheck,
    className: "bg-accent/15 text-accent border-accent/30"
  },
  pending: {
    label: "Pending",
    variant: "outline",
    icon: Clock,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
  },
  processing: {
    label: "Processing",
    variant: "secondary",
    icon: LoaderCircle,
    className: "bg-primary/10 text-primary border-primary/30"
  }
};
function fmt(n) {
  return `$${n.toLocaleString()}`;
}
function printPayslip(record) {
  const win = window.open("", "_blank", "width=600,height=800");
  if (!win) return;
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Payslip — ${record.staffName} — ${record.month}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; color: #111; }
        h1 { font-size: 22px; margin-bottom: 4px; }
        .sub { color: #666; font-size: 13px; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        td { padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; }
        td:last-child { text-align: right; font-weight: 500; }
        .total td { font-size: 16px; font-weight: 700; border-top: 2px solid #111; border-bottom: none; }
        .badge { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px;
          background: #d1fae5; color: #065f46; }
        footer { margin-top: 32px; font-size: 12px; color: #aaa; text-align: center; }
      </style>
    </head>
    <body>
      <h1>ShopManager Pro — Payslip</h1>
      <div class="sub">Generated on ${(/* @__PURE__ */ new Date()).toLocaleDateString()}</div>
      <table>
        <tr><td>Employee</td><td>${record.staffName}</td></tr>
        <tr><td>Role</td><td>${record.role.charAt(0).toUpperCase() + record.role.slice(1)}</td></tr>
        <tr><td>Department</td><td>${record.department}</td></tr>
        <tr><td>Pay Period</td><td>${record.month}</td></tr>
        <tr><td>Status</td><td><span class="badge">${record.status.toUpperCase()}</span></td></tr>
      </table>
      <table style="margin-top: 24px;">
        <tr><td>Base Salary</td><td>$${record.baseSalary.toLocaleString()}</td></tr>
        <tr><td>Bonus</td><td>+ $${record.bonus.toLocaleString()}</td></tr>
        <tr><td>Deductions</td><td>− $${record.deductions.toLocaleString()}</td></tr>
        <tr class="total"><td>Net Pay</td><td>$${record.netPay.toLocaleString()}</td></tr>
      </table>
      ${record.notes ? `<p style="margin-top:16px;font-size:13px;color:#555;">Notes: ${record.notes}</p>` : ""}
      <footer>ShopManager Pro • Confidential Payroll Document</footer>
    </body>
    </html>
  `);
  win.document.close();
  win.focus();
  win.print();
}
function Payroll() {
  const { payroll, updatePayrollStatus } = useStoreContext();
  const [search, setSearch] = reactExports.useState("");
  const [selectedMonth, setSelectedMonth] = reactExports.useState("2024-04");
  const [statusFilter, setStatusFilter] = reactExports.useState(
    "all"
  );
  const filtered = payroll.filter((r) => {
    const matchMonth = r.month === selectedMonth;
    const matchSearch = r.staffName.toLowerCase().includes(search.toLowerCase()) || r.department.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return matchMonth && matchSearch && matchStatus;
  });
  const totalNetPay = filtered.reduce((s, r) => s + r.netPay, 0);
  const paidCount = filtered.filter((r) => r.status === "paid").length;
  const pendingCount = filtered.filter((r) => r.status === "pending").length;
  function handleMarkPaid(id) {
    updatePayrollStatus(id, "paid");
    ue.success("Payroll record marked as paid");
  }
  function printAll() {
    window.print();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6 no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 20, className: "text-primary" }),
          "Staff Payroll"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage monthly staff compensation and payslips" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "h-8 gap-1.5 text-xs",
            onClick: printAll,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
              "Print All"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "h-8 gap-1.5 text-xs",
            "data-ocid": "btn-export-payroll",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13 }),
              "Export"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
      {
        label: "Total Net Pay",
        value: fmt(totalNetPay),
        sub: `${filtered.length} employees`,
        className: "border-primary/20"
      },
      {
        label: "Paid",
        value: String(paidCount),
        sub: "processed",
        className: "border-accent/20"
      },
      {
        label: "Pending",
        value: String(pendingCount),
        sub: "awaiting approval",
        className: "border-yellow-500/20"
      },
      {
        label: "Total Bonus",
        value: fmt(filtered.reduce((s, r) => s + r.bonus, 0)),
        sub: "this period",
        className: ""
      }
    ].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("metric-card", c.className), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: c.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display", children: c.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: c.sub })
    ] }, c.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-4 no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[180px] max-w-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 13,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search staff…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "h-8 pl-8 text-xs",
            "data-ocid": "payroll-search"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedMonth, onValueChange: setSelectedMonth, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "h-8 w-36 text-xs",
            "data-ocid": "payroll-month-filter",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MONTH_OPTIONS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: m.value, children: m.label }, m.value)) })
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
                className: "h-8 w-32 text-xs",
                "data-ocid": "payroll-status-filter",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Statuses" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "paid", children: "Paid" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "pending", children: "Pending" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "processing", children: "Processing" })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-md overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground w-[200px]", children: "Employee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground", children: "Department" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Base" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Bonus" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Deductions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Net Pay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right no-print", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        TableCell,
        {
          colSpan: 8,
          className: "text-center py-12 text-muted-foreground text-sm",
          "data-ocid": "payroll-empty",
          children: "No payroll records for the selected period"
        }
      ) }) : filtered.map((r) => {
        const s = STATUS_CONFIG[r.status];
        const Icon = s.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            "data-ocid": `payroll-row-${r.id}`,
            className: "hover:bg-muted/20 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm", children: r.staffName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground capitalize", children: r.role })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: r.department }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-mono", children: fmt(r.baseSalary) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-mono text-accent", children: r.bonus > 0 ? `+${fmt(r.bonus)}` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-mono text-destructive", children: r.deductions > 0 ? `−${fmt(r.deductions)}` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-bold font-mono", children: fmt(r.netPay) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  className: cn("gap-1 text-xs border", s.className),
                  variant: "outline",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 11 }),
                    s.label
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right no-print", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-7 w-7 p-0",
                    onClick: () => printPayslip(r),
                    "aria-label": "Print payslip",
                    "data-ocid": `btn-print-payslip-${r.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 })
                  }
                ),
                r.status !== "paid" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 text-xs px-2 border-accent/40 text-accent hover:bg-accent/10",
                    onClick: () => handleMarkPaid(r.id),
                    "data-ocid": `btn-mark-paid-${r.id}`,
                    children: "Mark Paid"
                  }
                )
              ] }) })
            ]
          },
          r.id
        );
      }) })
    ] }) }),
    filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md px-5 py-3 flex items-center gap-6 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Period Total:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold font-display text-lg", children: fmt(totalNetPay) })
    ] }) })
  ] });
}
export {
  Payroll as default
};
