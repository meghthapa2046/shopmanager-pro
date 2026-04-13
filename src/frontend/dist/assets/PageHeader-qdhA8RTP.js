import { j as jsxRuntimeExports, L as Link, v as cn } from "./index-Bjy4sYzg.js";
function PageHeader({
  title,
  subtitle,
  actions,
  breadcrumbs,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("flex flex-col gap-1 mb-6", className),
      "data-ocid": "page-header",
      children: [
        breadcrumbs && breadcrumbs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "nav",
          {
            className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-1",
            "aria-label": "Breadcrumb",
            children: breadcrumbs.map((crumb, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "/" }),
              crumb.href && i < breadcrumbs.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: crumb.href,
                  className: "hover:text-foreground transition-colors",
                  children: crumb.label
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: i === breadcrumbs.length - 1 ? "text-foreground/70 font-medium" : "hover:text-foreground cursor-pointer transition-colors",
                  children: crumb.label
                }
              )
            ] }, crumb.label))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground leading-tight truncate", children: title }),
            subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5 leading-tight", children: subtitle })
          ] }),
          actions && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-shrink-0 no-print", children: actions })
        ] })
      ]
    }
  );
}
export {
  PageHeader as P
};
