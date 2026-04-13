import { l as useStoreContext, r as reactExports, j as jsxRuntimeExports, B as Button, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, t as ue } from "./index-Bjy4sYzg.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-DzTT7vUH.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { U as UserPlus } from "./user-plus-DHvr-D7J.js";
import "./search-Bb9tKmJS.js";
const COLUMNS = [
  {
    key: "name",
    header: "Name",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: r.name })
  },
  {
    key: "role",
    header: "Role",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: r.role })
  },
  { key: "email", header: "Email" },
  { key: "phone", header: "Phone" },
  {
    key: "department",
    header: "Dept",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: r.department })
  },
  {
    key: "salary",
    header: "Salary",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm", children: [
      "$",
      r.salary.toLocaleString()
    ] })
  },
  {
    key: "joinDate",
    header: "Joined",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: r.joinDate })
  },
  {
    key: "status",
    header: "Status",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: r.status })
  }
];
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "cashier",
  department: "",
  salary: 0,
  joinDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
  status: "active",
  address: ""
};
function StaffPage() {
  const { staff, addStaff } = useStoreContext();
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(emptyForm);
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      ue.error("Staff name is required");
      return;
    }
    addStaff(form);
    ue.success(`Staff member "${form.name}" added successfully`);
    setForm(emptyForm);
    setOpen(false);
  }
  const activeCount = staff.filter((s) => s.status === "active").length;
  const totalPayroll = staff.reduce((sum, s) => sum + s.salary, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Staff Management",
        subtitle: `${staff.length} staff members · ${activeCount} active · $${totalPayroll.toLocaleString()} monthly payroll`,
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Staff" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "h-8 gap-1.5 text-xs",
            onClick: () => setOpen(true),
            "data-ocid": "btn-add-staff",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { size: 13 }),
              "Add Staff"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-md p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        data: staff,
        columns: COLUMNS,
        searchPlaceholder: "Search by name, email, department...",
        searchKeys: ["name", "email", "department", "role"],
        pageSize: 10,
        emptyMessage: "No staff members yet."
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "dialog-add-staff", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add Staff Member" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-name", className: "text-xs", children: "Full Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-name",
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                placeholder: "Jane Smith",
                className: "h-8 text-sm bg-muted/40",
                required: true,
                "data-ocid": "input-staff-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-email", className: "text-xs", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-email",
                type: "email",
                value: form.email,
                onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
                placeholder: "jane@store.com",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-staff-email"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-phone", className: "text-xs", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-phone",
                value: form.phone,
                onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value })),
                placeholder: "+1 555-0000",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-staff-phone"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-role", className: "text-xs", children: "Role *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.role,
                onValueChange: (v) => setForm((f) => ({ ...f, role: v })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "st-role",
                      className: "h-8 text-sm bg-muted/40 border-border",
                      "data-ocid": "select-staff-role",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "admin", children: "Admin" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "manager", children: "Manager" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "storekeeper", children: "Store Keeper" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cashier", children: "Cashier" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-dept", className: "text-xs", children: "Department" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-dept",
                value: form.department,
                onChange: (e) => setForm((f) => ({ ...f, department: e.target.value })),
                placeholder: "Sales",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-staff-dept"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-salary", className: "text-xs", children: "Monthly Salary ($)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-salary",
                type: "number",
                min: 0,
                value: form.salary || "",
                onChange: (e) => setForm((f) => ({ ...f, salary: Number(e.target.value) })),
                placeholder: "3000",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-staff-salary"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-join", className: "text-xs", children: "Join Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-join",
                type: "date",
                value: form.joinDate,
                onChange: (e) => setForm((f) => ({ ...f, joinDate: e.target.value })),
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-staff-joindate"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-status", className: "text-xs", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.status,
                onValueChange: (v) => setForm((f) => ({
                  ...f,
                  status: v
                })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "st-status",
                      className: "h-8 text-sm bg-muted/40 border-border",
                      "data-ocid": "select-staff-status",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "active", children: "Active" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "inactive", children: "Inactive" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "st-address", className: "text-xs", children: "Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "st-address",
                value: form.address,
                onChange: (e) => setForm((f) => ({ ...f, address: e.target.value })),
                placeholder: "123 Staff St, NY",
                className: "h-8 text-sm bg-muted/40",
                "data-ocid": "input-staff-address"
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
              "data-ocid": "btn-cancel-staff",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", size: "sm", "data-ocid": "btn-save-staff", children: "Add Staff Member" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  StaffPage as default
};
