import { cn } from "@/lib/utils";
import { useLocation, useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Cog,
  Gift,
  LayoutDashboard,
  Package,
  PackageSearch,
  ReceiptText,
  RefreshCcw,
  ShoppingCart,
  TrendingUp,
  Users,
  Wallet,
  Warehouse,
} from "lucide-react";
import { useState } from "react";
import type { UserRole } from "../types";

interface NavItem {
  label: string;
  icon: React.ElementType;
  href?: string;
  roles?: UserRole[];
  children?: NavItem[];
  ocid?: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    ocid: "nav-dashboard",
    roles: ["admin", "manager"] as UserRole[],
  },
  {
    label: "Sales",
    icon: TrendingUp,
    ocid: "nav-sales",
    roles: ["admin", "manager", "storeKeeper"] as UserRole[],
    children: [
      {
        label: "New Sale",
        icon: CircleDollarSign,
        href: "/sales/new",
        ocid: "nav-sales-new",
        roles: ["admin", "manager", "storeKeeper"] as UserRole[],
      },
      {
        label: "Sales List",
        icon: ReceiptText,
        href: "/sales",
        ocid: "nav-sales-list",
        roles: ["admin", "manager", "storeKeeper"] as UserRole[],
      },
      {
        label: "Sales Returns",
        icon: RefreshCcw,
        href: "/returns?type=sale",
        ocid: "nav-sales-returns",
        roles: ["admin", "manager"] as UserRole[],
      },
    ],
  },
  {
    label: "Purchases",
    icon: ShoppingCart,
    ocid: "nav-purchases",
    roles: ["admin", "manager"] as UserRole[],
    children: [
      {
        label: "New Purchase",
        icon: Package,
        href: "/purchases/new",
        ocid: "nav-purchases-new",
      },
      {
        label: "Purchase List",
        icon: ReceiptText,
        href: "/purchases",
        ocid: "nav-purchases-list",
      },
      {
        label: "Purchase Returns",
        icon: RefreshCcw,
        href: "/returns?type=purchase",
        ocid: "nav-purchases-returns",
      },
    ],
  },
  {
    label: "Inventory",
    icon: Warehouse,
    ocid: "nav-inventory",
    roles: ["admin", "manager", "storeKeeper"] as UserRole[],
    children: [
      {
        label: "Products",
        icon: PackageSearch,
        href: "/inventory",
        ocid: "nav-products",
        roles: ["admin", "manager", "storeKeeper"] as UserRole[],
      },
      {
        label: "Adjust Stock",
        icon: RefreshCcw,
        href: "/inventory/adjust",
        ocid: "nav-adjust-stock",
        roles: ["admin", "manager", "storeKeeper"] as UserRole[],
      },
    ],
  },
  {
    label: "Reports",
    icon: BarChart3,
    ocid: "nav-reports",
    roles: ["admin", "manager"] as UserRole[],
    children: [
      {
        label: "Sales Report",
        icon: TrendingUp,
        href: "/reports/sales",
        ocid: "nav-report-sales",
      },
      {
        label: "Purchase Report",
        icon: ShoppingCart,
        href: "/reports/purchases",
        ocid: "nav-report-purchases",
      },
      {
        label: "Stock Report",
        icon: Warehouse,
        href: "/reports/stock",
        ocid: "nav-report-stock",
      },
      {
        label: "Profit & Loss",
        icon: CircleDollarSign,
        href: "/reports/profit-loss",
        ocid: "nav-report-pl",
      },
    ],
  },
  {
    label: "Customers",
    icon: Users,
    ocid: "nav-customers",
    roles: ["admin", "manager"] as UserRole[],
    children: [
      {
        label: "Customer List",
        icon: Users,
        href: "/customers",
        ocid: "nav-customers-list",
      },
      {
        label: "Loyalty Program",
        icon: Gift,
        href: "/customers/loyalty",
        ocid: "nav-customers-loyalty",
      },
    ],
  },
  {
    label: "Suppliers",
    icon: Package,
    href: "/suppliers",
    ocid: "nav-suppliers",
    roles: ["admin", "manager"] as UserRole[],
  },
  {
    label: "Staff",
    icon: Users,
    ocid: "nav-staff-section",
    roles: ["admin"] as UserRole[],
    children: [
      {
        label: "Staff List",
        icon: Users,
        href: "/staff",
        ocid: "nav-staff",
      },
      {
        label: "Payroll",
        icon: Wallet,
        href: "/payroll",
        ocid: "nav-payroll",
      },
    ],
  },
  {
    label: "Settings",
    icon: Cog,
    href: "/settings",
    ocid: "nav-settings",
    roles: ["admin"] as UserRole[],
  },
];

interface SidebarProps {
  currentRole: UserRole;
  collapsed: boolean;
}

function NavItemRow({
  item,
  collapsed,
  level = 0,
  currentPath,
  onNavigate,
}: {
  item: NavItem;
  collapsed: boolean;
  level?: number;
  currentPath: string;
  onNavigate: (href: string) => void;
}) {
  const isParent = !!item.children?.length;
  const isActive = item.href
    ? currentPath === item.href || currentPath.startsWith(`${item.href}/`)
    : false;
  const hasActiveChild = item.children?.some(
    (c) =>
      c.href &&
      (currentPath === c.href || currentPath.startsWith(`${c.href}/`)),
  );
  const [open, setOpen] = useState(hasActiveChild ?? false);

  function handleClick() {
    if (item.href) onNavigate(item.href);
    else setOpen((o) => !o);
  }

  return (
    <>
      <button
        type="button"
        data-ocid={item.ocid}
        onClick={handleClick}
        className={cn(
          "w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-smooth text-left",
          level === 0 ? "min-h-[36px]" : "min-h-[32px] ml-2 pl-4 text-xs",
          isActive || hasActiveChild
            ? "bg-sidebar-primary/10 text-sidebar-primary"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          collapsed && level === 0 && "justify-center px-2",
        )}
        title={collapsed ? item.label : undefined}
      >
        <item.icon size={level === 0 ? 16 : 14} className="flex-shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{item.label}</span>
            {isParent && (
              <span className="flex-shrink-0">
                {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              </span>
            )}
          </>
        )}
      </button>
      {isParent && !collapsed && open && (
        <div className="ml-2 mt-0.5 border-l border-sidebar-border pl-2 flex flex-col gap-0.5">
          {item.children!.map((child) => (
            <NavItemRow
              key={child.ocid}
              item={child}
              collapsed={false}
              level={1}
              currentPath={currentPath}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </>
  );
}

export function Sidebar({ currentRole, collapsed }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  function visibleItems(items: NavItem[]): NavItem[] {
    return items
      .filter((item) => !item.roles || item.roles.includes(currentRole))
      .map((item) => ({
        ...item,
        children: item.children ? visibleItems(item.children) : undefined,
      }));
  }

  const items = visibleItems(NAV_ITEMS);

  return (
    <nav
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-smooth overflow-hidden",
        collapsed ? "w-14" : "w-56",
      )}
      aria-label="Primary navigation"
    >
      <div className="flex-1 overflow-y-auto py-3 px-2 flex flex-col gap-0.5 scrollbar-thin">
        {items.map((item) => (
          <NavItemRow
            key={item.ocid}
            item={item}
            collapsed={collapsed}
            currentPath={currentPath}
            onNavigate={(href) => navigate({ to: href })}
          />
        ))}
      </div>
    </nav>
  );
}
