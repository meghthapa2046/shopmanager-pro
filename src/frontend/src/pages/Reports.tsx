import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  PackageSearch,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";

interface ReportCard {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  color: string;
  metrics: string[];
}

const reportCards: ReportCard[] = [
  {
    title: "Sales Report",
    description:
      "Track all sales transactions, revenue, discounts, and returns with date-range filtering.",
    href: "/reports/sales",
    icon: <TrendingUp size={22} />,
    color: "text-accent",
    metrics: ["Total Revenue", "Transactions", "Discounts", "Returns"],
  },
  {
    title: "Purchase Report",
    description:
      "Analyze purchase orders, supplier payments, and procurement costs over any period.",
    href: "/reports/purchases",
    icon: <ShoppingCart size={22} />,
    color: "text-blue-400",
    metrics: ["Total Cost", "PO Count", "Discounts", "Returns"],
  },
  {
    title: "Stock Report",
    description:
      "Full inventory snapshot: stock levels, valuations, low-stock alerts, and reorder status.",
    href: "/reports/stock",
    icon: <PackageSearch size={22} />,
    color: "text-yellow-400",
    metrics: ["Total Products", "Stock Value", "Low Stock", "Out of Stock"],
  },
  {
    title: "Profit & Loss",
    description:
      "Comprehensive P&L statement with gross profit, operating expenses, and net profit/loss.",
    href: "/reports/profit-loss",
    icon: <BarChart2 size={22} />,
    color: "text-primary",
    metrics: ["Revenue", "COGS", "Gross Profit", "Net Profit/Loss"],
  },
];

export default function Reports() {
  return (
    <div className="p-6">
      <PageHeader
        title="Reports Hub"
        subtitle="Comprehensive analytics and reporting for all business operations"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports" },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {reportCards.map((card) => (
          <Link
            key={card.href}
            to={card.href as "/reports/sales"}
            data-ocid={`report-card-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="metric-card group cursor-pointer hover:border-primary/40 hover:shadow-md transition-all duration-200 h-full flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-lg bg-muted/60 ${card.color} flex-shrink-0`}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <h2 className="font-semibold font-display text-foreground text-base leading-tight">
                      {card.title}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {card.metrics.map((m) => (
                  <div
                    key={m}
                    className="bg-muted/40 rounded px-2.5 py-1.5 text-xs text-muted-foreground font-medium"
                  >
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-md border border-border bg-card">
        <p className="text-xs text-muted-foreground">
          <span className="text-foreground font-medium">Tip:</span> Use the{" "}
          <span className="text-primary font-medium">Print</span> button on any
          report page to generate a print-ready version, or{" "}
          <span className="text-primary font-medium">Export CSV</span> to
          download the data.
        </p>
      </div>
    </div>
  );
}
