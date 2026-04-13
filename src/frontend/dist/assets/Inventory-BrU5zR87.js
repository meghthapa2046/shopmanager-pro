import { c as createLucideIcon, l as useStoreContext, u as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, P as Printer, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, t as ue } from "./index-Bjy4sYzg.js";
import { B as Badge } from "./badge-DPOCtPtf.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-DzTT7vUH.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { M as MetricCard } from "./MetricCard-CwKec39s.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { P as Plus } from "./plus-BYg1Kgn-.js";
import { T as TriangleAlert } from "./triangle-alert-DgzYCx01.js";
import "./search-Bb9tKmJS.js";
import "./trending-down-BqDnNYre.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
      key: "hh9hay"
    }
  ],
  ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
  ["path", { d: "M12 22V12", key: "d0xqtd" }]
];
const Box = createLucideIcon("box", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
function getStockStatus(p) {
  if (p.quantity === 0) return "out_of_stock";
  if (p.quantity <= p.lowStockThreshold) return "low_stock";
  return "in_stock";
}
const CATEGORIES = [
  "Electronics",
  "Peripherals",
  "Accessories",
  "Storage",
  "Audio",
  "Other"
];
const EMPTY_FORM = {
  name: "",
  sku: "",
  category: "Electronics",
  unit: "pcs",
  salePrice: "",
  purchasePrice: "",
  quantity: "",
  lowStockThreshold: "5",
  supplierId: "s1"
};
const columns = [
  {
    key: "sku",
    header: "SKU",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary font-semibold", children: r.sku })
  },
  {
    key: "name",
    header: "Name",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: r.name })
  },
  {
    key: "category",
    header: "Category",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs font-normal", children: r.category })
  },
  {
    key: "quantity",
    header: "Current Stock",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `font-mono font-bold ${r.quantity === 0 ? "text-destructive" : r.quantity <= r.lowStockThreshold ? "text-yellow-400" : "text-foreground"}`,
        children: r.quantity
      }
    )
  },
  {
    key: "lowStockThreshold",
    header: "Reorder Level",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: r.lowStockThreshold })
  },
  {
    key: "salePrice",
    header: "Unit Price",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.salePrice) })
  },
  {
    key: "purchasePrice",
    header: "Cost Price",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.purchasePrice) })
  },
  {
    key: "id",
    header: "Stock Value",
    align: "right",
    sortable: false,
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-accent", children: fmt(r.purchasePrice * r.quantity) })
  },
  {
    key: "unit",
    header: "Status",
    sortable: false,
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: getStockStatus(r) })
  }
];
function Inventory() {
  const store = useStoreContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const filteredProducts = reactExports.useMemo(() => {
    if (activeTab === "all") return store.products;
    return store.products.filter((p) => getStockStatus(p) === activeTab);
  }, [store.products, activeTab]);
  const totalStockValue = store.products.reduce(
    (sum, p) => sum + p.purchasePrice * p.quantity,
    0
  );
  const lowStockCount = store.products.filter(
    (p) => p.quantity > 0 && p.quantity <= p.lowStockThreshold
  ).length;
  const outOfStockCount = store.products.filter((p) => p.quantity === 0).length;
  function setField(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }
  function handleAdd() {
    if (!form.name.trim() || !form.sku.trim()) {
      ue.error("Name and SKU are required");
      return;
    }
    const salePrice = Number.parseFloat(form.salePrice);
    const purchasePrice = Number.parseFloat(form.purchasePrice);
    const quantity = Number.parseInt(form.quantity, 10);
    const lowStockThreshold = Number.parseInt(form.lowStockThreshold, 10);
    if (Number.isNaN(salePrice) || Number.isNaN(purchasePrice) || Number.isNaN(quantity) || Number.isNaN(lowStockThreshold)) {
      ue.error(
        "Enter valid numeric values for prices, stock, and threshold"
      );
      return;
    }
    store.addProduct({
      sku: form.sku.trim().toUpperCase(),
      name: form.name.trim(),
      category: form.category,
      unit: form.unit,
      salePrice,
      purchasePrice,
      quantity,
      lowStockThreshold,
      supplierId: form.supplierId
    });
    ue.success(`Product "${form.name}" added to inventory`);
    setForm(EMPTY_FORM);
    setDialogOpen(false);
  }
  const tabs = [
    { key: "all", label: "All Products", count: store.products.length },
    { key: "low_stock", label: "Low Stock", count: lowStockCount },
    { key: "out_of_stock", label: "Out of Stock", count: outOfStockCount }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Inventory",
        subtitle: "Track and manage your product stock levels",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Inventory" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => window.print(),
              "data-ocid": "btn-print-inventory",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
                " Print Report"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => navigate({ to: "/inventory/adjust" }),
              "data-ocid": "btn-adjust-stock",
              children: "Adjust Stock"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => setDialogOpen(true),
              "data-ocid": "btn-add-product",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                " Add Product"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          label: "Total Products",
          value: store.products.length,
          icon: Box,
          iconColor: "text-primary"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          label: "Stock Value",
          value: fmt(totalStockValue),
          icon: DollarSign,
          iconColor: "text-accent",
          mono: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          label: "Low Stock",
          value: lowStockCount,
          icon: TriangleAlert,
          iconColor: "text-yellow-400",
          trendLabel: "items below reorder level"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          label: "Out of Stock",
          value: outOfStockCount,
          icon: CircleX,
          iconColor: "text-destructive",
          trendLabel: "items need restocking"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 mb-4 bg-muted/40 p-1 rounded-md w-fit no-print",
        "data-ocid": "inventory-tabs",
        children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.key),
            "data-ocid": `tab-${tab.key}`,
            className: `flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${activeTab === tab.key ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { size: 11 }),
              tab.label,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `ml-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${activeTab === tab.key ? tab.key === "low_stock" ? "bg-yellow-500/15 text-yellow-400" : tab.key === "out_of_stock" ? "bg-destructive/15 text-destructive" : "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"}`,
                  children: tab.count
                }
              )
            ]
          },
          tab.key
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        data: filteredProducts,
        columns,
        searchKeys: ["sku", "name", "category"],
        searchPlaceholder: "Search products...",
        pageSize: 15,
        emptyMessage: activeTab === "low_stock" ? "No low stock items" : activeTab === "out_of_stock" ? "No out of stock items" : "No products found"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-2xl bg-card border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-base", children: "Add New Product" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
            "Product Name ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.name,
              onChange: (e) => setField("name", e.target.value),
              placeholder: "e.g. Wireless Keyboard",
              className: "h-9 text-sm",
              "data-ocid": "input-product-name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
            "SKU ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.sku,
              onChange: (e) => setField("sku", e.target.value),
              placeholder: "e.g. WK-001",
              className: "h-9 text-sm font-mono",
              "data-ocid": "input-product-sku"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.category,
              onValueChange: (v) => setField("category", v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "h-9 text-sm",
                    "data-ocid": "select-category",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Unit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.unit,
              onValueChange: (v) => setField("unit", v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 text-sm", "data-ocid": "select-unit", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["pcs", "box", "kg", "ltr", "set", "pair"].map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: u, children: u }, u)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
            "Sale Price ($) ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: "0",
              step: "0.01",
              value: form.salePrice,
              onChange: (e) => setField("salePrice", e.target.value),
              placeholder: "0.00",
              className: "h-9 text-sm font-mono",
              "data-ocid": "input-sale-price"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
            "Cost Price ($) ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: "0",
              step: "0.01",
              value: form.purchasePrice,
              onChange: (e) => setField("purchasePrice", e.target.value),
              placeholder: "0.00",
              className: "h-9 text-sm font-mono",
              "data-ocid": "input-cost-price"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
            "Initial Stock ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: "0",
              value: form.quantity,
              onChange: (e) => setField("quantity", e.target.value),
              placeholder: "0",
              className: "h-9 text-sm font-mono",
              "data-ocid": "input-initial-stock"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Reorder Level" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: "0",
              value: form.lowStockThreshold,
              onChange: (e) => setField("lowStockThreshold", e.target.value),
              placeholder: "5",
              className: "h-9 text-sm font-mono",
              "data-ocid": "input-reorder-level"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 mt-4 pt-4 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => {
              setForm(EMPTY_FORM);
              setDialogOpen(false);
            },
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: handleAdd,
            "data-ocid": "btn-confirm-add-product",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1" }),
              " Add Product"
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  Inventory as default
};
