import { l as useStoreContext, r as reactExports, j as jsxRuntimeExports, B as Button, t as ue } from "./index-Bjy4sYzg.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DzTT7vUH.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { U as UserPlus } from "./user-plus-DHvr-D7J.js";
import "./search-Bb9tKmJS.js";
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
const COLUMNS = [
  {
    key: "name",
    header: "Name",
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
    header: "Total Purchases",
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
    header: "Balance",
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
function Customers() {
  const { customers, addCustomer } = useStoreContext();
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(emptyForm);
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      ue.error("Customer name is required");
      return;
    }
    addCustomer({ ...form, totalPurchases: 0, totalPaid: 0, balance: 0 });
    ue.success(`Customer "${form.name}" added successfully`);
    setForm(emptyForm);
    setOpen(false);
  }
  const totalBalance = customers.reduce((s, c) => s + c.balance, 0);
  const totalRevenue = customers.reduce((s, c) => s + c.totalPurchases, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Customers",
        subtitle: `${customers.length} customers · ${fmt(totalRevenue)} total revenue · ${fmt(totalBalance)} outstanding`,
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Customers" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "h-8 gap-1.5 text-xs",
            onClick: () => setOpen(true),
            "data-ocid": "btn-add-customer",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { size: 13 }),
              "Add Customer"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-md p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        data: customers,
        columns: COLUMNS,
        searchPlaceholder: "Search by name, email, phone...",
        searchKeys: ["name", "email", "phone", "city"],
        pageSize: 10,
        emptyMessage: "No customers yet. Add your first customer."
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "dialog-add-customer", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Customer" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-name", className: "text-xs", children: "Full Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "c-name",
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                placeholder: "Alice Cooper",
                className: "h-8 text-sm bg-muted/40",
                required: true,
                "data-ocid": "input-customer-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-email", className: "text-xs", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "c-email",
                type: "email",
                value: form.email,
                onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
                placeholder: "alice@example.com",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-customer-email"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-phone", className: "text-xs", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "c-phone",
                value: form.phone,
                onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value })),
                placeholder: "+1 555-0000",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-customer-phone"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-city", className: "text-xs", children: "City" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "c-city",
                value: form.city,
                onChange: (e) => setForm((f) => ({ ...f, city: e.target.value })),
                placeholder: "New York",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-customer-city"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "c-address", className: "text-xs", children: "Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "c-address",
                value: form.address,
                onChange: (e) => setForm((f) => ({ ...f, address: e.target.value })),
                placeholder: "123 Main St",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-customer-address"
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
              "data-ocid": "btn-cancel-customer",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", size: "sm", "data-ocid": "btn-save-customer", children: "Add Customer" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Customers as default
};
