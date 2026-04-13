import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  Bell,
  CheckCircle2,
  Crown,
  Shield,
  Store,
  Warehouse,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import type { UserRole } from "../types";

interface RoleCard {
  role: UserRole;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  borderColor: string;
  bgColor: string;
  permissions: string[];
}

const ROLE_CARDS: RoleCard[] = [
  {
    role: "admin" as UserRole,
    label: "Admin",
    description:
      "Full system access. Manage all operations, users, finances, and settings.",
    icon: <Crown size={20} />,
    color: "text-primary",
    borderColor: "border-primary/40",
    bgColor: "bg-primary/10",
    permissions: [
      "All sales & purchase operations",
      "Financial reports & P&L",
      "Staff management",
      "System settings",
      "Stock adjustments",
    ],
  },
  {
    role: "manager" as UserRole,
    label: "Store Manager",
    description:
      "Manage daily operations. Access to sales, purchases, customers, and reports.",
    icon: <Shield size={20} />,
    color: "text-blue-400",
    borderColor: "border-blue-400/40",
    bgColor: "bg-blue-400/10",
    permissions: [
      "Sales & purchase management",
      "Customer & supplier records",
      "View reports",
      "Inventory oversight",
      "Staff view only",
    ],
  },
  {
    role: "storeKeeper" as UserRole,
    label: "Store Keeper",
    description:
      "Inventory focused. Stock entry, adjustments, and product management only.",
    icon: <Warehouse size={20} />,
    color: "text-purple-400",
    borderColor: "border-purple-400/40",
    bgColor: "bg-purple-400/10",
    permissions: [
      "Stock entry & adjustments",
      "Product management",
      "Inventory reports",
      "Purchase receipt",
      "No financial access",
    ],
  },
];

export default function Settings() {
  const store = useStoreContext();
  const [storeName, setStoreName] = useState("ShopManager Pro");
  const [currency, setCurrency] = useState("USD");
  const [taxRate, setTaxRate] = useState("0");
  const [lowStockAlert, setLowStockAlert] = useState("10");

  function handleSave() {
    toast.success("Settings saved successfully");
  }

  const activeRoleCard = ROLE_CARDS.find((r) => r.role === store.currentRole);

  return (
    <div className="p-6">
      <PageHeader
        title="Settings"
        subtitle="Configure system preferences, active role, and shop identity"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Settings" },
        ]}
      />

      {/* Current Role Banner */}
      <div className="mb-6 p-4 rounded-md bg-card border border-border flex items-center gap-3">
        <div className="p-2 rounded-lg bg-muted/60">
          <Store size={18} className="text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Currently Active As</p>
          <p className="text-sm font-semibold text-foreground">
            {activeRoleCard?.label ?? store.currentRole}
          </p>
        </div>
        <div className="flex-1" />
        {activeRoleCard && (
          <div
            className={cn(
              "px-3 py-1 rounded text-xs font-medium border",
              activeRoleCard.borderColor,
              activeRoleCard.bgColor,
              activeRoleCard.color,
            )}
            data-ocid="current-role-badge"
          >
            {activeRoleCard.label}
          </div>
        )}
      </div>

      {/* Role Selector Cards */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-foreground mb-3">
          Switch Active Role
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ROLE_CARDS.map((card) => {
            const isActive = store.currentRole === card.role;
            return (
              <button
                key={card.role}
                type="button"
                onClick={() => {
                  store.setCurrentRole(card.role);
                  toast.success(`Switched to ${card.label}`);
                }}
                data-ocid={`role-card-${card.role}`}
                className={cn(
                  "text-left p-4 rounded-md border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? cn(card.borderColor, card.bgColor)
                    : "bg-card border-border hover:border-muted-foreground/40",
                )}
                aria-pressed={isActive}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={cn(
                      "p-2 rounded-lg",
                      isActive ? "bg-background/40" : "bg-muted/60",
                    )}
                  >
                    <span
                      className={
                        isActive ? card.color : "text-muted-foreground"
                      }
                    >
                      {card.icon}
                    </span>
                  </div>
                  {isActive && (
                    <CheckCircle2
                      size={18}
                      className={card.color}
                      aria-label="Active role"
                    />
                  )}
                </div>
                <p
                  className={cn(
                    "text-sm font-semibold mb-1",
                    isActive ? card.color : "text-foreground",
                  )}
                >
                  {card.label}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  {card.description}
                </p>
                <ul className="space-y-1">
                  {card.permissions.map((perm) => (
                    <li
                      key={perm}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span
                        className={cn(
                          "w-1 h-1 rounded-full flex-shrink-0",
                          isActive
                            ? card.color.replace("text-", "bg-")
                            : "bg-muted-foreground",
                        )}
                      />
                      {perm}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>

      <Separator className="mb-6" />

      {/* Store Settings */}
      <div className="max-w-2xl">
        <div className="bg-card border border-border rounded-md p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Store size={16} className="text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Store Information
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Store Name</Label>
              <Input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="h-9 text-sm bg-muted/40"
                data-ocid="input-store-name"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Currency</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger
                  data-ocid="select-currency"
                  className="h-9 text-sm bg-muted/40"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD — US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR — Euro</SelectItem>
                  <SelectItem value="GBP">GBP — British Pound</SelectItem>
                  <SelectItem value="PKR">PKR — Pakistani Rupee</SelectItem>
                  <SelectItem value="INR">INR — Indian Rupee</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Default Tax Rate (%)</Label>
              <Input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="h-9 text-sm font-mono bg-muted/40"
                min={0}
                max={100}
                data-ocid="input-tax-rate"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Financial Year Start</Label>
              <Select defaultValue="jan">
                <SelectTrigger className="h-9 text-sm bg-muted/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jan">January</SelectItem>
                  <SelectItem value="apr">April</SelectItem>
                  <SelectItem value="jul">July</SelectItem>
                  <SelectItem value="oct">October</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-card border border-border rounded-md p-5 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Bell size={16} className="text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Alerts & Notifications
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Low Stock Alert Threshold</Label>
              <Input
                type="number"
                value={lowStockAlert}
                onChange={(e) => setLowStockAlert(e.target.value)}
                className="h-9 text-sm font-mono bg-muted/40"
                min={1}
                data-ocid="input-low-stock-threshold"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Alert Email</Label>
              <Input
                type="email"
                defaultValue="admin@store.com"
                className="h-9 text-sm bg-muted/40"
                data-ocid="input-alert-email"
              />
            </div>
          </div>
        </div>

        <Button size="sm" onClick={handleSave} data-ocid="btn-save-settings">
          Save Settings
        </Button>
      </div>

      <div className="mt-6 p-3 rounded-md border border-border bg-muted/20 max-w-2xl">
        <p className="text-xs text-muted-foreground">
          <span className="text-foreground font-medium">Note:</span> Role
          switching simulates multi-user access for demonstration. In
          production, roles are assigned per user account and enforced at the
          backend.
        </p>
      </div>
    </div>
  );
}
