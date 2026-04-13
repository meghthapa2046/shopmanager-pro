import { l as useStoreContext, r as reactExports, j as jsxRuntimeExports, B as Button, P as Printer, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, t as ue } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { T as Textarea } from "./textarea-vaqVZ59C.js";
import { D as DataTable } from "./DataTable-BakaXYl9.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { S as StatusBadge } from "./StatusBadge-DaYMuqSs.js";
import { P as Plus } from "./plus-BYg1Kgn-.js";
import "./search-Bb9tKmJS.js";
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
function TypeBadge({ type }) {
  const isSaleReturn = type === "sale_return";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${isSaleReturn ? "bg-blue-500/15 text-blue-400 border-blue-500/25" : "bg-orange-500/15 text-orange-400 border-orange-500/25"}`,
      children: isSaleReturn ? "Sale Return" : "Purchase Return"
    }
  );
}
const columns = [
  {
    key: "invoiceNumber",
    header: "Ref #",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: r.invoiceNumber })
  },
  { key: "createdAt", header: "Date" },
  {
    key: "type",
    header: "Type",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(TypeBadge, { type: r.type })
  },
  { key: "partyName", header: "Party" },
  {
    key: "items",
    header: "Items",
    align: "center",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: r.items.length })
  },
  {
    key: "total",
    header: "Amount",
    align: "right",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(r.total) })
  },
  {
    key: "status",
    header: "Status",
    render: (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: r.status })
  }
];
function Returns() {
  const store = useStoreContext();
  const [typeFilter, setTypeFilter] = reactExports.useState("all");
  const [showForm, setShowForm] = reactExports.useState(false);
  const [returnType, setReturnType] = reactExports.useState("sale_return");
  const [originalRef, setOriginalRef] = reactExports.useState("");
  const [returnProduct, setReturnProduct] = reactExports.useState("");
  const [returnQty, setReturnQty] = reactExports.useState(1);
  const [returnReason, setReturnReason] = reactExports.useState("");
  const returns = reactExports.useMemo(() => {
    return store.transactions.filter((t) => {
      if (t.type !== "sale_return" && t.type !== "purchase_return")
        return false;
      if (typeFilter !== "all" && t.type !== typeFilter) return false;
      return true;
    });
  }, [store.transactions, typeFilter]);
  const totalReturns = returns.reduce((s, t) => s + t.total, 0);
  function getPartyForReturn(type) {
    const origTx = store.transactions.find(
      (t) => t.invoiceNumber === originalRef && (type === "sale_return" ? t.type === "sale" : t.type === "purchase")
    );
    if (origTx) {
      return {
        partyId: origTx.partyId,
        partyName: origTx.partyName,
        partyType: origTx.partyType
      };
    }
    if (type === "sale_return" && store.customers.length > 0) {
      const c = store.customers[0];
      return { partyId: c.id, partyName: c.name, partyType: "customer" };
    }
    if (type === "purchase_return" && store.suppliers.length > 0) {
      const s = store.suppliers[0];
      return { partyId: s.id, partyName: s.name, partyType: "supplier" };
    }
    return { partyId: "", partyName: "Unknown", partyType: "customer" };
  }
  function handleSubmitReturn() {
    if (!returnProduct) {
      ue.error("Please select a product");
      return;
    }
    if (!originalRef.trim()) {
      ue.error("Please enter original transaction reference");
      return;
    }
    if (!returnReason.trim()) {
      ue.error("Please enter a return reason");
      return;
    }
    const product = store.products.find((p) => p.id === returnProduct);
    if (!product) {
      ue.error("Product not found");
      return;
    }
    const price = returnType === "sale_return" ? product.salePrice : product.purchasePrice;
    const itemTotal = returnQty * price;
    const party = getPartyForReturn(returnType);
    const refNum = `${returnType === "sale_return" ? "SR" : "PR"}-${String(Date.now()).slice(-4)}`;
    const tx = {
      invoiceNumber: refNum,
      type: returnType,
      partyId: party.partyId,
      partyName: party.partyName,
      partyType: party.partyType,
      items: [
        {
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          quantity: returnQty,
          unitPrice: price,
          total: itemTotal
        }
      ],
      subtotal: itemTotal,
      discount: 0,
      tax: 0,
      total: itemTotal,
      paid: itemTotal,
      balance: 0,
      status: "completed",
      notes: `Return for ${originalRef}. Reason: ${returnReason}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      updatedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      createdBy: "current_user"
    };
    store.addTransaction(tx);
    ue.success(`Return ${refNum} recorded successfully`);
    setReturnProduct("");
    setReturnQty(1);
    setReturnReason("");
    setOriginalRef("");
    setShowForm(false);
  }
  function resetForm() {
    setReturnProduct("");
    setReturnQty(1);
    setReturnReason("");
    setOriginalRef("");
    setShowForm(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Returns",
        subtitle: `${returns.length} return transactions`,
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Returns" }
        ],
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => window.print(),
              "data-ocid": "btn-print-returns",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 13 }),
                " Print"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => setShowForm((f) => !f),
              "data-ocid": "btn-new-return",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                " Record Return"
              ]
            }
          )
        ] })
      }
    ),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-md p-4 mb-4 animate-fade-in",
        "data-ocid": "return-form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2 mb-4", children: "Record New Return" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Return Type *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: returnType,
                    onValueChange: (v) => setReturnType(v),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          "data-ocid": "select-return-type",
                          className: "h-9 text-sm",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "sale_return", children: "Sale Return" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "purchase_return", children: "Purchase Return" })
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Original Transaction Ref *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: originalRef,
                    onChange: (e) => setOriginalRef(e.target.value),
                    className: "h-9 text-sm font-mono",
                    placeholder: "e.g. INV-7890 or PO-0045",
                    "data-ocid": "input-original-ref"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Enter the invoice or PO number of the original transaction" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Return Reason *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    value: returnReason,
                    onChange: (e) => setReturnReason(e.target.value),
                    className: "text-sm resize-none h-20",
                    placeholder: "Describe the reason for return...",
                    "data-ocid": "input-return-reason"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Product *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: returnProduct, onValueChange: setReturnProduct, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      "data-ocid": "select-return-product",
                      className: "h-9 text-sm",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select product being returned..." })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: store.products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: p.id, children: [
                    p.name,
                    " (",
                    p.sku,
                    ")"
                  ] }, p.id)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Return Quantity *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    value: returnQty,
                    onChange: (e) => setReturnQty(Math.max(1, Number(e.target.value))),
                    className: "h-9 text-sm font-mono",
                    min: 1,
                    "data-ocid": "input-return-qty"
                  }
                )
              ] }),
              returnProduct && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-md p-3 text-sm flex flex-col gap-1.5 border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Return Summary" }),
                (() => {
                  const p = store.products.find(
                    (x) => x.id === returnProduct
                  );
                  if (!p) return null;
                  const price = returnType === "sale_return" ? p.salePrice : p.purchasePrice;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Unit Price" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(price) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold text-sm border-t border-border pt-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Refund" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary", children: fmt(returnQty * price) })
                    ] })
                  ] });
                })()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-auto pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: resetForm,
                    "data-ocid": "btn-cancel-return",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    onClick: handleSubmitReturn,
                    "data-ocid": "btn-submit-return",
                    children: "Submit Return"
                  }
                )
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-4 bg-card border border-border rounded-md p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium whitespace-nowrap", children: "Type:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: typeFilter,
            onValueChange: (v) => setTypeFilter(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  "data-ocid": "filter-return-type",
                  className: "h-8 w-40 text-xs border-border bg-muted/40",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Returns" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "sale_return", children: "Sale Returns" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "purchase_return", children: "Purchase Returns" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Returns" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-semibold text-destructive", children: fmt(totalReturns) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Count" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-semibold", children: returns.length })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataTable,
      {
        data: returns,
        columns,
        searchKeys: ["invoiceNumber", "partyName"],
        searchPlaceholder: "Search returns by ref # or party...",
        pageSize: 15,
        emptyMessage: "No return transactions found. Use 'Record Return' to add one."
      }
    )
  ] });
}
export {
  Returns as default
};
