import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, v as cn, B as Button, V as ChevronRight, Y as ChevronUp, Z as ChevronDown } from "./index-Bjy4sYzg.js";
import { I as Input } from "./input-TXb2kPui.js";
import { S as Search } from "./search-Bb9tKmJS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
  ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
];
const ChevronsUpDown = createLucideIcon("chevrons-up-down", __iconNode);
function DataTable({
  data,
  columns,
  searchPlaceholder = "Search...",
  searchKeys = [],
  pageSize = 10,
  onRowClick,
  actions,
  className,
  emptyMessage = "No records found."
}) {
  const [search, setSearch] = reactExports.useState("");
  const [sortKey, setSortKey] = reactExports.useState(null);
  const [sortDir, setSortDir] = reactExports.useState(null);
  const [page, setPage] = reactExports.useState(1);
  const filtered = reactExports.useMemo(() => {
    let result = [...data];
    if (search && searchKeys.length) {
      const q = search.toLowerCase();
      result = result.filter(
        (row) => searchKeys.some(
          (k) => String(row[k] ?? "").toLowerCase().includes(q)
        )
      );
    }
    if (sortKey && sortDir) {
      result.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const aStr = String(av ?? "").toLowerCase();
        const bStr = String(bv ?? "").toLowerCase();
        const aNum = Number(av);
        const bNum = Number(bv);
        const isNum = !Number.isNaN(aNum) && !Number.isNaN(bNum);
        const cmp = isNum ? aNum - bNum : aStr.localeCompare(bStr);
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return result;
  }, [data, search, searchKeys, sortKey, sortDir]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  function handleSort(key) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("asc");
    } else if (sortDir === "asc") setSortDir("desc");
    else {
      setSortKey(null);
      setSortDir(null);
    }
    setPage(1);
  }
  function SortIcon({ colKey }) {
    if (sortKey !== colKey)
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronsUpDown, { size: 12, className: "opacity-30" });
    if (sortDir === "asc")
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 12, className: "text-primary" });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12, className: "text-primary" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex flex-col gap-3", className), children: [
    searchKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-xs no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Search,
        {
          size: 14,
          className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          "data-ocid": "table-search",
          value: search,
          onChange: (e) => {
            setSearch(e.target.value);
            setPage(1);
          },
          placeholder: searchPlaceholder,
          className: "pl-8 h-8 text-sm bg-muted/40 border-border"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-md border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "data-table min-w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        columns.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: cn(
              "data-table-cell data-table-header border-b border-border py-2.5 whitespace-nowrap",
              col.sortable !== false && "cursor-pointer select-none hover:text-foreground transition-colors",
              col.align === "right" && "text-right",
              col.align === "center" && "text-center",
              col.className
            ),
            onClick: () => col.sortable !== false && handleSort(String(col.key)),
            onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && col.sortable !== false && handleSort(String(col.key)),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
              col.header,
              col.sortable !== false && /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { colKey: String(col.key) })
            ] })
          },
          String(col.key)
        )),
        actions && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "data-table-cell data-table-header border-b border-border py-2.5 text-right no-print", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "td",
        {
          colSpan: columns.length + (actions ? 1 : 0),
          className: "text-center py-12 text-sm text-muted-foreground",
          children: emptyMessage
        }
      ) }) : paginated.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": "table-row",
          className: cn(
            "transition-colors",
            i % 2 === 0 ? "bg-card" : "bg-muted/20",
            onRowClick && "cursor-pointer hover:bg-muted/50"
          ),
          onClick: () => onRowClick == null ? void 0 : onRowClick(row),
          onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && (onRowClick == null ? void 0 : onRowClick(row)),
          children: [
            columns.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                className: cn(
                  "data-table-cell text-sm py-2.5",
                  col.align === "right" && "text-right font-mono",
                  col.align === "center" && "text-center",
                  col.className
                ),
                children: col.render ? col.render(row) : String(
                  row[String(col.key)] ?? ""
                )
              },
              String(col.key)
            )),
            actions && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                className: "data-table-cell py-2 text-right no-print",
                onClick: (e) => e.stopPropagation(),
                onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && e.stopPropagation(),
                children: actions(row)
              }
            )
          ]
        },
        row.id
      )) })
    ] }) }),
    totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground no-print", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        filtered.length,
        " record",
        filtered.length !== 1 ? "s" : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "h-7 px-2",
            onClick: () => setPage((p) => Math.max(1, p - 1)),
            disabled: page === 1,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 13 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-2 font-medium text-foreground", children: [
          page,
          " / ",
          totalPages
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "h-7 px-2",
            onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
            disabled: page === totalPages,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 })
          }
        )
      ] })
    ] })
  ] });
}
export {
  DataTable as D
};
