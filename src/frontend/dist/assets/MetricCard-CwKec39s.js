import { j as jsxRuntimeExports, v as cn, T as TrendingUp } from "./index-Bjy4sYzg.js";
import { T as TrendingDown } from "./trending-down-BqDnNYre.js";
function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  trendLabel,
  iconColor = "text-primary",
  className,
  mono = false
}) {
  const isPositive = (trend ?? 0) >= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "metric-card",
      className: cn(
        "metric-card flex flex-col gap-3 group cursor-default select-none",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "p-1.5 rounded-md bg-muted/60 group-hover:bg-muted transition-smooth",
                iconColor
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "text-2xl font-bold text-foreground leading-none",
                mono && "font-mono"
              ),
              children: value
            }
          ),
          trend !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "flex items-center gap-0.5 text-xs font-medium",
                isPositive ? "text-accent" : "text-destructive"
              ),
              children: [
                isPositive ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 13 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { size: 13 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  Math.abs(trend),
                  "%"
                ] })
              ]
            }
          )
        ] }),
        trendLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground leading-tight", children: trendLabel })
      ]
    }
  );
}
export {
  MetricCard as M
};
