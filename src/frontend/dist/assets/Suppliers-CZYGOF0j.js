import { c as createLucideIcon, l as useStoreContext, r as reactExports, j as jsxRuntimeExports, B as Button, t as ue } from "./index-Bjy4sYzg.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DzTT7vUH.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import "./search-Bb9tKmJS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode);
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
const COLUMNS = [
  {
    key: "name",
    header: "Company Name",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: r.name })
  },
  { key: "phone", header: "Phone" },
  { key: "email", header: "Email" },
  {
    key: "city",
    header: "City",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: r.city })
  },
  {
    key: "totalPurchases",
    header: "Total Supplied",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.totalPurchases) })
  },
  {
    key: "totalPaid",
    header: "Total Paid",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.totalPaid) })
  },
  {
    key: "balance",
    header: "Balance Due",
    align: "right",
    render: (r) => r.balance > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive font-medium font-mono", children: fmt(r.balance) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs", children: "Cleared" })
  },
  {
    key: "createdAt",
    header: "Since",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: r.createdAt })
  }
];
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: ""
};
function Suppliers() {
  const { suppliers, addSupplier } = useStoreContext();
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(emptyForm);
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      ue.error("Supplier name is required");
      return;
    }
    addSupplier({ ...form, totalPurchases: 0, totalPaid: 0, balance: 0 });
    ue.success(`Supplier "${form.name}" added successfully`);
    setForm(emptyForm);
    setOpen(false);
  }
  const totalOwed = suppliers.reduce((s, sup) => s + sup.balance, 0);
  const totalSupplied = suppliers.reduce((s, sup) => s + sup.totalPurchases, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Suppliers",
        subtitle: `${suppliers.length} suppliers · ${fmt(totalSupplied)} total supplied · ${fmt(totalOwed)} balance due`,
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Suppliers" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "h-8 gap-1.5 text-xs",
            onClick: () => setOpen(true),
            "data-ocid": "btn-add-supplier",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 13 }),
              "Add Supplier"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-md p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        data: suppliers,
        columns: COLUMNS,
        searchPlaceholder: "Search by name, email, city...",
        searchKeys: ["name", "email", "phone", "city"],
        pageSize: 10,
        emptyMessage: "No suppliers yet. Add your first supplier."
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "dialog-add-supplier", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Supplier" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-name", className: "text-xs", children: "Company Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "s-name",
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                placeholder: "TechSource Global",
                className: "h-8 text-sm bg-muted/40",
                required: true,
                "data-ocid": "input-supplier-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-email", className: "text-xs", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "s-email",
                type: "email",
                value: form.email,
                onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
                placeholder: "orders@supplier.com",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-supplier-email"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-phone", className: "text-xs", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "s-phone",
                value: form.phone,
                onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value })),
                placeholder: "+1 800-XXXX",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-supplier-phone"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-city", className: "text-xs", children: "City" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "s-city",
                value: form.city,
                onChange: (e) => setForm((f) => ({ ...f, city: e.target.value })),
                placeholder: "San Jose",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-supplier-city"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-address", className: "text-xs", children: "Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "s-address",
                value: form.address,
                onChange: (e) => setForm((f) => ({ ...f, address: e.target.value })),
                placeholder: "10 Industrial Park",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-supplier-address"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => {
                setForm(emptyForm);
                setOpen(false);
              },
              "data-ocid": "btn-cancel-supplier",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", size: "sm", "data-ocid": "btn-save-supplier", children: "Add Supplier" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Suppliers as default
};
