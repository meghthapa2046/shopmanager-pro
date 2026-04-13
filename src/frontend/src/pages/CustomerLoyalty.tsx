import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Gift,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useStoreContext } from "../components/Layout";
import type { LoyaltyBalance, LoyaltyTransactionType } from "../types";

const TIER_CONFIG: Record<
  LoyaltyBalance["tier"],
  { label: string; className: string; stars: number }
> = {
  bronze: {
    label: "Bronze",
    className:
      "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/30",
    stars: 1,
  },
  silver: {
    label: "Silver",
    className: "bg-muted text-muted-foreground border-border",
    stars: 2,
  },
  gold: {
    label: "Gold",
    className:
      "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
    stars: 3,
  },
  platinum: {
    label: "Platinum",
    className: "bg-primary/10 text-primary border-primary/30",
    stars: 4,
  },
};

const TX_ICON: Record<
  LoyaltyTransactionType,
  { icon: React.ElementType; className: string }
> = {
  earn: { icon: ArrowUpRight, className: "text-accent" },
  redeem: { icon: ArrowDownLeft, className: "text-destructive" },
  adjustment: { icon: SlidersHorizontal, className: "text-primary" },
  expire: { icon: Minus, className: "text-muted-foreground" },
};

export default function CustomerLoyalty() {
  const {
    loyaltyBalances,
    loyaltyTransactions,
    adjustLoyaltyPoints,
    customers,
  } = useStoreContext();
  const [search, setSearch] = useState("");
  const [adjustCustomerId, setAdjustCustomerId] = useState<string | null>(null);
  const [adjustPoints, setAdjustPoints] = useState("");
  const [adjustType, setAdjustType] = useState<
    "earn" | "redeem" | "adjustment"
  >("adjustment");
  const [adjustNote, setAdjustNote] = useState("");

  const filteredBalances = loyaltyBalances.filter((b) =>
    b.customerName.toLowerCase().includes(search.toLowerCase()),
  );

  const selectedCustomer = adjustCustomerId
    ? customers.find((c) => c.id === adjustCustomerId)
    : null;
  const selectedBalance = adjustCustomerId
    ? loyaltyBalances.find((b) => b.customerId === adjustCustomerId)
    : null;

  const recentTx = loyaltyTransactions
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 20);

  const filteredTx = adjustCustomerId
    ? loyaltyTransactions
        .filter((t) => t.customerId === adjustCustomerId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : recentTx;

  const totalPointsInCirculation = loyaltyBalances.reduce(
    (s, b) => s + b.currentBalance,
    0,
  );
  const goldAndAbove = loyaltyBalances.filter(
    (b) => b.tier === "gold" || b.tier === "platinum",
  ).length;

  function handleAdjust() {
    if (!adjustCustomerId || !adjustPoints || !selectedBalance) return;
    const pts = Number.parseInt(adjustPoints, 10);
    if (Number.isNaN(pts) || pts === 0) {
      toast.error("Enter a valid point amount");
      return;
    }
    const finalPts = adjustType === "redeem" ? -Math.abs(pts) : Math.abs(pts);
    if (
      adjustType === "redeem" &&
      Math.abs(finalPts) > selectedBalance.currentBalance
    ) {
      toast.error("Insufficient loyalty balance");
      return;
    }
    adjustLoyaltyPoints(
      adjustCustomerId,
      selectedBalance.customerName,
      finalPts,
      adjustType as LoyaltyTransactionType,
      adjustNote || `Manual ${adjustType} — ${Math.abs(pts)} points`,
    );
    toast.success(
      `${Math.abs(pts)} points ${adjustType === "redeem" ? "redeemed" : "added"} successfully`,
    );
    setAdjustPoints("");
    setAdjustNote("");
  }

  return (
    <div className="p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold font-display flex items-center gap-2">
            <Gift size={20} className="text-primary" />
            Customer Loyalty
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage loyalty points, tiers, and customer rewards
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Members",
            value: String(loyaltyBalances.length),
            sub: "enrolled customers",
          },
          {
            label: "Points in Circulation",
            value: totalPointsInCirculation.toLocaleString(),
            sub: "active points",
          },
          {
            label: "Gold & Platinum",
            value: String(goldAndAbove),
            sub: "premium members",
          },
          {
            label: "Avg. Balance",
            value: Math.round(
              totalPointsInCirculation / (loyaltyBalances.length || 1),
            ).toLocaleString(),
            sub: "points per member",
          },
        ].map((c) => (
          <div key={c.label} className="metric-card">
            <p className="text-xs text-muted-foreground mb-1">{c.label}</p>
            <p className="text-2xl font-bold font-display">{c.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Customer balances */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                placeholder="Search customers…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 pl-8 text-xs"
                data-ocid="loyalty-search"
              />
            </div>
          </div>

          <div className="bg-card border border-border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground">
                    Customer
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground">
                    Tier
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                    Earned
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                    Redeemed
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                    Balance
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-tight text-muted-foreground text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBalances.map((b) => {
                  const tier = TIER_CONFIG[b.tier];
                  const isSelected = adjustCustomerId === b.customerId;
                  return (
                    <TableRow
                      key={b.customerId}
                      data-ocid={`loyalty-row-${b.customerId}`}
                      className={cn(
                        "hover:bg-muted/20 transition-colors cursor-pointer",
                        isSelected && "bg-primary/5 border-l-2 border-primary",
                      )}
                      onClick={() =>
                        setAdjustCustomerId(isSelected ? null : b.customerId)
                      }
                    >
                      <TableCell>
                        <p className="font-medium text-sm">{b.customerName}</p>
                        <p className="text-xs text-muted-foreground">
                          Since {b.memberSince}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn("gap-1 text-xs border", tier.className)}
                          variant="outline"
                        >
                          {"★".repeat(tier.stars)} {tier.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm font-mono">
                        {b.totalEarned.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right text-sm font-mono text-muted-foreground">
                        {b.totalRedeemed.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-sm font-bold font-mono text-accent">
                          {b.currentBalance.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs px-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            setAdjustCustomerId(
                              isSelected ? null : b.customerId,
                            );
                          }}
                          data-ocid={`btn-loyalty-adjust-${b.customerId}`}
                        >
                          {isSelected ? "Close" : "Adjust"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Right: Adjustment panel + recent transactions */}
        <div className="space-y-4">
          {/* Adjustment panel */}
          <div className="bg-card border border-border rounded-md p-4">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-1.5">
              <Star size={14} className="text-primary" />
              {selectedCustomer
                ? `Adjust — ${selectedCustomer.name}`
                : "Select a customer to adjust"}
            </h3>

            {selectedBalance && (
              <p className="text-xs text-muted-foreground mb-3">
                Current balance:{" "}
                <span className="font-bold text-accent">
                  {selectedBalance.currentBalance.toLocaleString()} pts
                </span>
              </p>
            )}

            <div className="space-y-2">
              <div className="flex gap-1">
                {(["earn", "redeem", "adjustment"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={cn(
                      "flex-1 text-xs py-1.5 rounded border transition-smooth capitalize",
                      adjustType === t
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground hover:border-primary/40",
                    )}
                    onClick={() => setAdjustType(t)}
                    data-ocid={`loyalty-type-${t}`}
                  >
                    {t === "earn" && <Plus size={10} className="inline mr-1" />}
                    {t === "redeem" && (
                      <Minus size={10} className="inline mr-1" />
                    )}
                    {t}
                  </button>
                ))}
              </div>

              <Input
                type="number"
                min="1"
                placeholder="Points"
                value={adjustPoints}
                onChange={(e) => setAdjustPoints(e.target.value)}
                className="h-8 text-xs"
                disabled={!adjustCustomerId}
                data-ocid="loyalty-points-input"
              />
              <Input
                placeholder="Note (optional)"
                value={adjustNote}
                onChange={(e) => setAdjustNote(e.target.value)}
                className="h-8 text-xs"
                disabled={!adjustCustomerId}
                data-ocid="loyalty-note-input"
              />
              <Button
                size="sm"
                className="w-full h-8 text-xs"
                disabled={!adjustCustomerId || !adjustPoints}
                onClick={handleAdjust}
                data-ocid="btn-loyalty-save"
              >
                Apply Adjustment
              </Button>
            </div>
          </div>

          {/* Recent transactions */}
          <div className="bg-card border border-border rounded-md overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-tight">
                {adjustCustomerId ? "Customer History" : "Recent Transactions"}
              </p>
            </div>
            <div className="divide-y divide-border max-h-[360px] overflow-y-auto">
              {filteredTx.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-6">
                  No transactions
                </p>
              ) : (
                filteredTx.map((tx) => {
                  const cfg = TX_ICON[tx.type];
                  const Icon = cfg.icon;
                  return (
                    <div
                      key={tx.id}
                      className="px-4 py-3 flex items-start gap-3"
                      data-ocid={`loyalty-tx-${tx.id}`}
                    >
                      <div
                        className={cn("mt-0.5 flex-shrink-0", cfg.className)}
                      >
                        <Icon size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">
                          {tx.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {tx.customerName} · {tx.createdAt}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p
                          className={cn(
                            "text-xs font-bold font-mono",
                            tx.points > 0 ? "text-accent" : "text-destructive",
                          )}
                        >
                          {tx.points > 0 ? "+" : ""}
                          {tx.points.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {tx.balance.toLocaleString()} bal
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
