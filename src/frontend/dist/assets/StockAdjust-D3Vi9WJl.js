import { c as createLucideIcon, l as useStoreContext, r as reactExports, j as jsxRuntimeExports, B as Button, P as Printer, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, t as ue } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { T as Textarea } from "./textarea-vaqVZ59C.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { R as RefreshCw } from "./refresh-cw--l2PqAdq.js";
import "./search-Bb9tKmJS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
];
const ArrowDown = createLucideIcon("arrow-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
];
const ArrowUp = createLucideIcon("arrow-up", __iconNode);
const ADJ_TYPE_CONFIG = {
  in: {
    label: "Stock In (+)",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { size: 12, className: "text-accent" }),
    sign: 1
  },
  out: {
    label: "Stock Out (−)",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { size: 12, className: "text-destructive" }),
    sign: -1
  },
  correction: {
    label: "Correction (Set absolute)",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 12, className: "text-primary" }),
    sign: 0
  }
};
const historyColumns = [
  {
    key: "createdAt",
    header: "Date",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: r.createdAt })
  },
  {
    key: "productName",
    header: "Product",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: r.productName })
  },
  {
    key: "sku",
    header: "SKU",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: r.sku })
  },
  {
    key: "previousQty",
    header: "Before",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: r.previousQty })
  },
  {
    key: "adjustedQty",
    header: "Change",
    align: "right",
    render: (r) => {
      const isPositive = r.adjustedQty >= 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: `font-mono font-bold inline-flex items-center gap-0.5 ${isPositive ? "text-accent" : "text-destructive"}`,
          children: [
            isPositive ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { size: 11 }),
            Math.abs(r.adjustedQty)
          ]
        }
      );
    }
  },
  {
    key: "newQty",
    header: "After",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-foreground", children: r.newQty })
  },
  {
    key: "adjustedQty",
    header: "Type",
    sortable: false,
    render: (r) => {
      if (r.adjustedQty > 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: "in_stock" });
      if (r.adjustedQty < 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: "out_of_stock" });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: "pending" });
    }
  },
  {
    key: "reason",
    header: "Reason",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs truncate max-w-[200px] block", children: r.reason })
  },
  {
    key: "adjustedBy",
    header: "By",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: r.adjustedBy })
  }
];
function StockAdjust() {
  const store = useStoreContext();
  const [productId, setProductId] = reactExports.useState("");
  const [adjType, setAdjType] = reactExports.useState("in");
  const [quantity, setQuantity] = reactExports.useState("");
  const [reason, setReason] = reactExports.useState("");
  const [date, setDate] = reactExports.useState(
    () => (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  );
  const product = reactExports.useMemo(
    () => store.products.find((p) => p.id === productId),
    [store.products, productId]
  );
  const previewQty = reactExports.useMemo(() => {
    if (!product) return null;
    const qty = Number.parseInt(quantity, 10);
    if (Number.isNaN(qty) || qty < 0) return null;
    if (adjType === "correction") return qty;
    if (adjType === "in") return product.quantity + qty;
    return Math.max(0, product.quantity - qty);
  }, [product, adjType, quantity]);
  const adjustedQtyDelta = reactExports.useMemo(() => {
    if (!product || previewQty === null) return null;
    return previewQty - product.quantity;
  }, [product, previewQty]);
  function handleSubmit() {
    if (!product) {
      ue.error("Select a product");
      return;
    }
    const qty = Number.parseInt(quantity, 10);
    if (Number.isNaN(qty) || qty < 0) {
      ue.error("Enter a valid positive quantity");
      return;
    }
    if (!reason.trim()) {
      ue.error("Provide a reason for adjustment");
      return;
    }
    const newQty = adjType === "correction" ? qty : adjType === "in" ? product.quantity + qty : Math.max(0, product.quantity - qty);
    const delta = newQty - product.quantity;
    store.addStockAdjustment({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      previousQty: product.quantity,
      adjustedQty: delta,
      newQty,
      reason: reason.trim(),
      adjustedBy: "Current User"
    });
    ue.success(`Stock adjusted: ${product.name} → ${newQty} units`);
    setProductId("");
    setAdjType("in");
    setQuantity("");
    setReason("");
    setDate((/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Stock Adjustment",
        subtitle: "Correct inventory quantities with a full audit trail",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Adjust Stock" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 text-xs",
            onClick: () => window.print(),
            "data-ocid": "btn-print-adjustments",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
              " Print History"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-5 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 14, className: "text-primary" }),
        "New Stock Adjustment"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
              "Product ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: productId, onValueChange: setProductId, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  "data-ocid": "select-adjust-product",
                  className: "h-9 text-sm",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Search & select product..." })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: store.products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: p.sku }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
                  "(",
                  p.quantity,
                  " in stock)"
                ] })
              ] }) }, p.id)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Adjustment Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: adjType,
                onValueChange: (v) => setAdjType(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      "data-ocid": "select-adj-type",
                      className: "h-9 text-sm",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.keys(ADJ_TYPE_CONFIG).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: k, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    ADJ_TYPE_CONFIG[k].icon,
                    ADJ_TYPE_CONFIG[k].label
                  ] }) }, k)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
              "Quantity ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "0",
                value: quantity,
                onChange: (e) => setQuantity(e.target.value),
                placeholder: adjType === "correction" ? "Enter new absolute quantity" : "Enter quantity to adjust",
                className: "h-9 text-sm font-mono",
                "data-ocid": "input-adjustment-qty"
              }
            )
          ] }),
          product && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-muted/40 border border-border rounded-md p-4",
              "data-ocid": "stock-preview",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-3", children: "Stock Preview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Current" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-lg text-foreground", children: product.quantity })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Change" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `font-mono font-bold text-lg ${adjustedQtyDelta === null ? "text-muted-foreground" : adjustedQtyDelta >= 0 ? "text-accent" : "text-destructive"}`,
                        children: adjustedQtyDelta === null ? "—" : adjustedQtyDelta >= 0 ? `+${adjustedQtyDelta}` : adjustedQtyDelta
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "After" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `font-mono font-bold text-lg ${previewQty === null ? "text-muted-foreground" : previewQty === 0 ? "text-destructive" : previewQty <= product.lowStockThreshold ? "text-yellow-400" : "text-accent"}`,
                        children: previewQty === null ? "—" : previewQty
                      }
                    )
                  ] })
                ] }),
                previewQty !== null && previewQty <= product.lowStockThreshold && previewQty > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-yellow-400 mt-2 flex items-center gap-1", children: [
                  "⚠ Result will be below reorder level (",
                  product.lowStockThreshold,
                  ")"
                ] }),
                previewQty === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-2", children: "⚠ Product will be out of stock" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs mb-1.5 block", children: [
              "Reason ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: reason,
                onChange: (e) => setReason(e.target.value),
                placeholder: "e.g. Damaged in transit, inventory count correction, customer return restocked...",
                className: "text-sm resize-none h-24",
                "data-ocid": "input-adjust-reason"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Adjustment Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: date,
                onChange: (e) => setDate(e.target.value),
                className: "h-9 text-sm",
                "data-ocid": "input-adj-date"
              }
            )
          ] }),
          product && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 border border-border rounded-md p-3 text-xs space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-semibold uppercase tracking-wide text-[10px] mb-2", children: "Product Info" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "SKU" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary font-semibold", children: product.sku })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: product.category })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Reorder At" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                product.lowStockThreshold,
                " units"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Cost Price" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                "$",
                product.purchasePrice.toFixed(2)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSubmit,
              size: "sm",
              className: "w-full gap-1.5",
              "data-ocid": "btn-apply-adjustment",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13 }),
                " Apply Adjustment"
              ]
            }
          ) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-1.5 h-4 bg-primary rounded-full" }),
      "Adjustment History",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-normal text-muted-foreground", children: [
        "(",
        store.stockAdjustments.length,
        " records)"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        data: store.stockAdjustments,
        columns: historyColumns,
        searchKeys: ["productName", "sku", "reason", "adjustedBy"],
        searchPlaceholder: "Search adjustments...",
        pageSize: 10,
        emptyMessage: "No stock adjustments recorded yet"
      }
    )
  ] });
}
export {
  StockAdjust as default
};
