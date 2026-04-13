import { l as useStoreContext, u as useNavigate, r as reactExports, j as jsxRuntimeExports, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, B as Button, t as ue } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { T as Textarea } from "./textarea-vaqVZ59C.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { P as Plus } from "./plus-BYg1Kgn-.js";
import { T as Trash2 } from "./trash-2-BLFniq_A.js";
function fmt(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
function NewPurchase() {
  const store = useStoreContext();
  const navigate = useNavigate();
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const poNum = `PO-${String(Date.now()).slice(-4)}`;
  const [supplierId, setSupplierId] = reactExports.useState("");
  const [purchaseDate, setPurchaseDate] = reactExports.useState(today);
  const [notes, setNotes] = reactExports.useState("");
  const [purchaseStatus, setPurchaseStatus] = reactExports.useState(
    "completed"
  );
  const [discount, setDiscount] = reactExports.useState(0);
  const [items, setItems] = reactExports.useState([]);
  const [selectedProduct, setSelectedProduct] = reactExports.useState("");
  const [qty, setQty] = reactExports.useState(1);
  const [unitPrice, setUnitPrice] = reactExports.useState(0);
  function addItem() {
    const product = store.products.find((p) => p.id === selectedProduct);
    if (!product) return;
    const price = unitPrice > 0 ? unitPrice : product.purchasePrice;
    setItems((prev) => [
      ...prev,
      {
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        quantity: qty,
        unitPrice: price,
        total: qty * price
      }
    ]);
    setSelectedProduct("");
    setQty(1);
    setUnitPrice(0);
  }
  function updateItemQty(idx, newQty) {
    setItems(
      (prev) => prev.map(
        (item, i) => i === idx ? { ...item, quantity: newQty, total: newQty * item.unitPrice } : item
      )
    );
  }
  function removeItem(idx) {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  }
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const total = Math.max(0, subtotal - discount);
  const supplier = store.suppliers.find((s) => s.id === supplierId);
  function handleSubmit() {
    if (!supplierId) {
      ue.error("Please select a supplier");
      return;
    }
    if (items.length === 0) {
      ue.error("Add at least one item");
      return;
    }
    const tx = {
      invoiceNumber: poNum,
      type: "purchase",
      partyId: supplierId,
      partyName: (supplier == null ? void 0 : supplier.name) ?? "",
      partyType: "supplier",
      items,
      subtotal,
      discount,
      tax: 0,
      total,
      paid: purchaseStatus === "completed" ? total : 0,
      balance: purchaseStatus === "completed" ? 0 : total,
      status: purchaseStatus,
      notes,
      createdAt: purchaseDate,
      updatedAt: purchaseDate,
      createdBy: "current_user"
    };
    store.addTransaction(tx);
    ue.success(`Purchase ${poNum} created successfully`);
    navigate({ to: "/purchases" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "New Purchase",
        subtitle: `PO: ${poNum}`,
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "New Purchase" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-4 flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Purchase Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Supplier *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: supplierId, onValueChange: setSupplierId, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  "data-ocid": "select-supplier",
                  className: "h-9 text-sm",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select supplier..." })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: store.suppliers.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.id, children: s.name }, s.id)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Purchase Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: purchaseDate,
                onChange: (e) => setPurchaseDate(e.target.value),
                className: "h-9 text-sm bg-muted/20",
                "data-ocid": "input-purchase-date"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: purchaseStatus,
                onValueChange: (v) => setPurchaseStatus(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      "data-ocid": "select-status-purchase",
                      className: "h-9 text-sm",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "completed", children: "Completed" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "pending", children: "Pending" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Discount ($)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: discount,
                onChange: (e) => setDiscount(Number(e.target.value)),
                className: "h-9 text-sm font-mono",
                min: 0,
                "data-ocid": "input-discount-purchase"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Notes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                className: "text-sm resize-none h-20",
                placeholder: "Optional notes for this purchase...",
                "data-ocid": "input-notes-purchase"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-4 flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Add Product" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Product" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: selectedProduct,
                onValueChange: (v) => {
                  setSelectedProduct(v);
                  const p = store.products.find((x) => x.id === v);
                  if (p) setUnitPrice(p.purchasePrice);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      "data-ocid": "select-product-purchase",
                      className: "h-9 text-sm",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select product..." })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: store.products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: p.id, children: [
                    p.name,
                    " (",
                    p.sku,
                    ")"
                  ] }, p.id)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Qty" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: qty,
                  onChange: (e) => setQty(Math.max(1, Number(e.target.value))),
                  className: "h-9 text-sm font-mono",
                  min: 1,
                  "data-ocid": "input-qty-purchase"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs mb-1.5 block", children: "Unit Price" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: unitPrice,
                  onChange: (e) => setUnitPrice(Number(e.target.value)),
                  className: "h-9 text-sm font-mono",
                  min: 0,
                  "data-ocid": "input-unit-price-purchase"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: addItem,
                disabled: !selectedProduct,
                className: "gap-1 text-xs w-full h-9",
                "data-ocid": "btn-add-item-purchase",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                  " Add"
                ]
              }
            ) })
          ] }),
          selectedProduct && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Line total:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: fmt(qty * unitPrice) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md overflow-hidden mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Line Items" }),
        items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          items.length,
          " item",
          items.length !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "data-table w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2.5", children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2.5", children: "SKU" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2.5 text-right", children: "Qty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2.5 text-right", children: "Unit Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2.5 text-right", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header py-2.5 text-right", children: "Action" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 6,
            className: "text-center py-10 text-sm text-muted-foreground",
            children: "No items added yet. Select a product above."
          }
        ) }) : items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: `break-inside-avoid ${idx % 2 === 0 ? "bg-card" : "bg-muted/20"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2.5 text-sm font-medium", children: item.productName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2.5 font-mono text-xs text-muted-foreground", children: item.sku }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: item.quantity,
                  onChange: (e) => updateItemQty(idx, Math.max(1, Number(e.target.value))),
                  className: "h-7 w-16 text-xs font-mono text-right ml-auto",
                  min: 1
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2.5 text-right font-mono text-sm", children: fmt(item.unitPrice) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2.5 text-right font-mono text-sm font-semibold", children: fmt(item.total) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "data-table-cell py-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "h-7 w-7 p-0 text-destructive hover:text-destructive",
                  onClick: () => removeItem(idx),
                  "aria-label": "Remove item",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                }
              ) })
            ]
          },
          `${item.productId}-${idx}`
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => navigate({ to: "/purchases" }),
            "data-ocid": "btn-cancel-purchase",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            onClick: handleSubmit,
            disabled: !supplierId || items.length === 0,
            "data-ocid": "btn-save-purchase",
            children: purchaseStatus === "completed" ? "Complete Purchase" : "Save as Pending"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-4 w-64 flex flex-col gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmt(subtotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Discount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-destructive", children: [
            "-",
            fmt(discount)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold text-base border-t border-border pt-2 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Grand Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary", children: fmt(total) })
        ] })
      ] })
    ] })
  ] });
}
export {
  NewPurchase as default
};
