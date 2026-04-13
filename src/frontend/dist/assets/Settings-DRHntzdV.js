import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a2 as Primitive, v as cn, l as useStoreContext, a3 as Store, t as ue, n as Select, o as SelectTrigger, p as SelectValue, q as SelectContent, s as SelectItem, B as Button, W as Warehouse } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { L as Label } from "./label-B1gn6K1s.js";
import { P as PageHeader } from "./PageHeader-qdhA8RTP.js";
import { C as CircleCheck } from "./circle-check-D7DyQFMI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const ROLE_CARDS = [
  {
    role: "admin",
    label: "Admin",
    description: "Full system access. Manage all operations, users, finances, and settings.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 20 }),
    color: "text-primary",
    borderColor: "border-primary/40",
    bgColor: "bg-primary/10",
    permissions: [
      "All sales & purchase operations",
      "Financial reports & P&L",
      "Staff management",
      "System settings",
      "Stock adjustments"
    ]
  },
  {
    role: "manager",
    label: "Store Manager",
    description: "Manage daily operations. Access to sales, purchases, customers, and reports.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 20 }),
    color: "text-blue-400",
    borderColor: "border-blue-400/40",
    bgColor: "bg-blue-400/10",
    permissions: [
      "Sales & purchase management",
      "Customer & supplier records",
      "View reports",
      "Inventory oversight",
      "Staff view only"
    ]
  },
  {
    role: "storeKeeper",
    label: "Store Keeper",
    description: "Inventory focused. Stock entry, adjustments, and product management only.",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Warehouse, { size: 20 }),
    color: "text-purple-400",
    borderColor: "border-purple-400/40",
    bgColor: "bg-purple-400/10",
    permissions: [
      "Stock entry & adjustments",
      "Product management",
      "Inventory reports",
      "Purchase receipt",
      "No financial access"
    ]
  }
];
function Settings() {
  const store = useStoreContext();
  const [storeName, setStoreName] = reactExports.useState("ShopManager Pro");
  const [currency, setCurrency] = reactExports.useState("USD");
  const [taxRate, setTaxRate] = reactExports.useState("0");
  const [lowStockAlert, setLowStockAlert] = reactExports.useState("10");
  function handleSave() {
    ue.success("Settings saved successfully");
  }
  const activeRoleCard = ROLE_CARDS.find((r) => r.role === store.currentRole);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Settings",
        subtitle: "Configure system preferences, active role, and shop identity",
        breadcrumbs: [
          { label: "Dashboard", href: "/dashboard" },
          { label: "Settings" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 p-4 rounded-md bg-card border border-border flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-muted/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { size: 18, className: "text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Currently Active As" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: (activeRoleCard == null ? void 0 : activeRoleCard.label) ?? store.currentRole })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
      activeRoleCard && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "px-3 py-1 rounded text-xs font-medium border",
            activeRoleCard.borderColor,
            activeRoleCard.bgColor,
            activeRoleCard.color
          ),
          "data-ocid": "current-role-badge",
          children: activeRoleCard.label
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground mb-3", children: "Switch Active Role" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: ROLE_CARDS.map((card) => {
        const isActive = store.currentRole === card.role;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              store.setCurrentRole(card.role);
              ue.success(`Switched to ${card.label}`);
            },
            "data-ocid": `role-card-${card.role}`,
            className: cn(
              "text-left p-4 rounded-md border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive ? cn(card.borderColor, card.bgColor) : "bg-card border-border hover:border-muted-foreground/40"
            ),
            "aria-pressed": isActive,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "p-2 rounded-lg",
                      isActive ? "bg-background/40" : "bg-muted/60"
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: isActive ? card.color : "text-muted-foreground",
                        children: card.icon
                      }
                    )
                  }
                ),
                isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    size: 18,
                    className: card.color,
                    "aria-label": "Active role"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-sm font-semibold mb-1",
                    isActive ? card.color : "text-foreground"
                  ),
                  children: card.label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed mb-3", children: card.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: card.permissions.map((perm) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center gap-1.5 text-xs text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "w-1 h-1 rounded-full flex-shrink-0",
                          isActive ? card.color.replace("text-", "bg-") : "bg-muted-foreground"
                        )
                      }
                    ),
                    perm
                  ]
                },
                perm
              )) })
            ]
          },
          card.role
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-5 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { size: 16, className: "text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Store Information" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Store Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: storeName,
                onChange: (e) => setStoreName(e.target.value),
                className: "h-9 text-sm bg-muted/40",
                "data-ocid": "input-store-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Currency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: currency, onValueChange: setCurrency, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  "data-ocid": "select-currency",
                  className: "h-9 text-sm bg-muted/40",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "USD", children: "USD — US Dollar" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "EUR", children: "EUR — Euro" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "GBP", children: "GBP — British Pound" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "PKR", children: "PKR — Pakistani Rupee" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "INR", children: "INR — Indian Rupee" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Default Tax Rate (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: taxRate,
                onChange: (e) => setTaxRate(e.target.value),
                className: "h-9 text-sm font-mono bg-muted/40",
                min: 0,
                max: 100,
                "data-ocid": "input-tax-rate"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Financial Year Start" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "jan", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 text-sm bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "jan", children: "January" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "apr", children: "April" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "jul", children: "July" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "oct", children: "October" })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-5 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 16, className: "text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Alerts & Notifications" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Low Stock Alert Threshold" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: lowStockAlert,
                onChange: (e) => setLowStockAlert(e.target.value),
                className: "h-9 text-sm font-mono bg-muted/40",
                min: 1,
                "data-ocid": "input-low-stock-threshold"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Alert Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "email",
                defaultValue: "admin@store.com",
                className: "h-9 text-sm bg-muted/40",
                "data-ocid": "input-alert-email"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", onClick: handleSave, "data-ocid": "btn-save-settings", children: "Save Settings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 p-3 rounded-md border border-border bg-muted/20 max-w-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Note:" }),
      " Role switching simulates multi-user access for demonstration. In production, roles are assigned per user account and enforced at the backend."
    ] }) })
  ] });
}
export {
  Settings as default
};
