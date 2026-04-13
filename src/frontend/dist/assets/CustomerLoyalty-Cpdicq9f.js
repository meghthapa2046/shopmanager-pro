import { c as createLucideIcon, l as useStoreContext, r as reactExports, j as jsxRuntimeExports, $ as Gift, v as cn, B as Button, t as ue } from "./index-Bjy4sYzg.js";
import { B as Badge } from "./badge-DPOCtPtf.js";
import { I as Input } from "./input-TXb2kPui.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-CDwY2xsN.js";
import { S as Search } from "./search-Bb9tKmJS.js";
import { P as Plus } from "./plus-BYg1Kgn-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode$1);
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const TIER_CONFIG = {
  bronze: {
    label: "Bronze",
    className: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/30",
    stars: 1
  },
  silver: {
    label: "Silver",
    className: "bg-muted text-muted-foreground border-border",
    stars: 2
  },
  gold: {
    label: "Gold",
    className: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
    stars: 3
  },
  platinum: {
    label: "Platinum",
    className: "bg-primary/10 text-primary border-primary/30",
    stars: 4
  }
};
const TX_ICON = {
  earn: { icon: ArrowUpRight, className: "text-accent" },
  redeem: { icon: ArrowDownLeft, className: "text-destructive" },
  adjustment: { icon: SlidersHorizontal, className: "text-primary" },
  expire: { icon: Minus, className: "text-muted-foreground" }
};
function CustomerLoyalty() {
  const {
    loyaltyBalances,
    loyaltyTransactions,
    adjustLoyaltyPoints,
    customers
  } = useStoreContext();
  const [search, setSearch] = reactExports.useState("");
  const [adjustCustomerId, setAdjustCustomerId] = reactExports.useState(null);
  const [adjustPoints, setAdjustPoints] = reactExports.useState("");
  const [adjustType, setAdjustType] = reactExports.useState("adjustment");
  const [adjustNote, setAdjustNote] = reactExports.useState("");
  const filteredBalances = loyaltyBalances.filter(
    (b) => b.customerName.toLowerCase().includes(search.toLowerCase())
  );
  const selectedCustomer = adjustCustomerId ? customers.find((c) => c.id === adjustCustomerId) : null;
  const selectedBalance = adjustCustomerId ? loyaltyBalances.find((b) => b.customerId === adjustCustomerId) : null;
  const recentTx = loyaltyTransactions.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 20);
  const filteredTx = adjustCustomerId ? loyaltyTransactions.filter((t) => t.customerId === adjustCustomerId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) : recentTx;
  const totalPointsInCirculation = loyaltyBalances.reduce(
    (s, b) => s + b.currentBalance,
    0
  );
  const goldAndAbove = loyaltyBalances.filter(
    (b) => b.tier === "gold" || b.tier === "platinum"
  ).length;
  function handleAdjust() {
    if (!adjustCustomerId || !adjustPoints || !selectedBalance) return;
    const pts = Number.parseInt(adjustPoints, 10);
    if (Number.isNaN(pts) || pts === 0) {
      ue.error("Enter a valid point amount");
      return;
    }
    const finalPts = adjustType === "redeem" ? -Math.abs(pts) : Math.abs(pts);
    if (adjustType === "redeem" && Math.abs(finalPts) > selectedBalance.currentBalance) {
      ue.error("Insufficient loyalty balance");
      return;
    }
    adjustLoyaltyPoints(
      adjustCustomerId,
      selectedBalance.customerName,
      finalPts,
      adjustType,
      adjustNote || `Manual ${adjustType} — ${Math.abs(pts)} points`
    );
    ue.success(
      `${Math.abs(pts)} points ${adjustType === "redeem" ? "redeemed" : "added"} successfully`
    );
    setAdjustPoints("");
    setAdjustNote("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold font-display flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { size: 20, className: "text-primary" }),
        "Customer Loyalty"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage loyalty points, tiers, and customer rewards" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
      {
        label: "Total Members",
        value: String(loyaltyBalances.length),
        sub: "enrolled customers"
      },
      {
        label: "Points in Circulation",
        value: totalPointsInCirculation.toLocaleString(),
        sub: "active points"
      },
      {
        label: "Gold & Platinum",
        value: String(goldAndAbove),
        sub: "premium members"
      },
      {
        label: "Avg. Balance",
        value: Math.round(
          totalPointsInCirculation / (loyaltyBalances.length || 1)
        ).toLocaleString(),
        sub: "points per member"
      }
    ].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: c.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display", children: c.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: c.sub })
    ] }, c.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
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
              placeholder: "Search customers…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "h-8 pl-8 text-xs",
              "data-ocid": "loyalty-search"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-md overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground", children: "Customer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground", children: "Tier" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Earned" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Redeemed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Balance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filteredBalances.map((b) => {
            const tier = TIER_CONFIG[b.tier];
            const isSelected = adjustCustomerId === b.customerId;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TableRow,
              {
                "data-ocid": `loyalty-row-${b.customerId}`,
                className: cn(
                  "hover:bg-muted/20 transition-colors cursor-pointer",
                  isSelected && "bg-primary/5 border-l-2 border-primary"
                ),
                onClick: () => setAdjustCustomerId(isSelected ? null : b.customerId),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm", children: b.customerName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Since ",
                      b.memberSince
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      className: cn("gap-1 text-xs border", tier.className),
                      variant: "outline",
                      children: [
                        "★".repeat(tier.stars),
                        " ",
                        tier.label
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-mono", children: b.totalEarned.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm font-mono text-muted-foreground", children: b.totalRedeemed.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold font-mono text-accent", children: b.currentBalance.toLocaleString() }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 text-xs px-2",
                      onClick: (e) => {
                        e.stopPropagation();
                        setAdjustCustomerId(
                          isSelected ? null : b.customerId
                        );
                      },
                      "data-ocid": `btn-loyalty-adjust-${b.customerId}`,
                      children: isSelected ? "Close" : "Adjust"
                    }
                  ) })
                ]
              },
              b.customerId
            );
          }) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold mb-3 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14, className: "text-primary" }),
            selectedCustomer ? `Adjust — ${selectedCustomer.name}` : "Select a customer to adjust"
          ] }),
          selectedBalance && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
            "Current balance:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-accent", children: [
              selectedBalance.currentBalance.toLocaleString(),
              " pts"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: ["earn", "redeem", "adjustment"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: cn(
                  "flex-1 text-xs py-1.5 rounded border transition-smooth capitalize",
                  adjustType === t ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"
                ),
                onClick: () => setAdjustType(t),
                "data-ocid": `loyalty-type-${t}`,
                children: [
                  t === "earn" && /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 10, className: "inline mr-1" }),
                  t === "redeem" && /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 10, className: "inline mr-1" }),
                  t
                ]
              },
              t
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "1",
                placeholder: "Points",
                value: adjustPoints,
                onChange: (e) => setAdjustPoints(e.target.value),
                className: "h-8 text-xs",
                disabled: !adjustCustomerId,
                "data-ocid": "loyalty-points-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Note (optional)",
                value: adjustNote,
                onChange: (e) => setAdjustNote(e.target.value),
                className: "h-8 text-xs",
                disabled: !adjustCustomerId,
                "data-ocid": "loyalty-note-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "w-full h-8 text-xs",
                disabled: !adjustCustomerId || !adjustPoints,
                onClick: handleAdjust,
                "data-ocid": "btn-loyalty-save",
                children: "Apply Adjustment"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-md overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-tight", children: adjustCustomerId ? "Customer History" : "Recent Transactions" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border max-h-[360px] overflow-y-auto", children: filteredTx.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-6", children: "No transactions" }) : filteredTx.map((tx) => {
            const cfg = TX_ICON[tx.type];
            const Icon = cfg.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "px-4 py-3 flex items-start gap-3",
                "data-ocid": `loyalty-tx-${tx.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: cn("mt-0.5 flex-shrink-0", cfg.className),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium truncate", children: tx.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      tx.customerName,
                      " · ",
                      tx.createdAt
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: cn(
                          "text-xs font-bold font-mono",
                          tx.points > 0 ? "text-accent" : "text-destructive"
                        ),
                        children: [
                          tx.points > 0 ? "+" : "",
                          tx.points.toLocaleString()
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      tx.balance.toLocaleString(),
                      " bal"
                    ] })
                  ] })
                ]
              },
              tx.id
            );
          }) })
        ] })
      ] })
    ] })
  ] });
}
export {
  CustomerLoyalty as default
};
