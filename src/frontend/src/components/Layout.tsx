import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Download, Menu, Moon, Printer, Store, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { type ReactNode, createContext, useContext, useState } from "react";
import { Toaster } from "sonner";
import { useStore } from "../hooks/useStore";
import type { UserRole } from "../types";
import { Sidebar } from "./Sidebar";

type StoreState = ReturnType<typeof useStore>;
export const StoreContext = createContext<StoreState | null>(null);
export function useStoreContext() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStoreContext must be used inside Layout");
  return ctx;
}

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin",
  manager: "Store Manager",
  storeKeeper: "Store Keeper",
};

const ROLE_COLORS: Record<UserRole, string> = {
  admin: "text-primary",
  manager: "text-accent",
  storeKeeper: "text-secondary-foreground",
};

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-ocid="btn-theme-toggle"
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
    </Button>
  );
}

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const store = useStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div
      className="flex h-screen overflow-hidden bg-background text-foreground"
      data-ocid="app-layout"
    >
      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileSidebarOpen(false)}
          role="button"
          tabIndex={-1}
          aria-label="Close sidebar"
        />
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-shrink-0 relative z-20">
        <Sidebar currentRole={store.currentRole} collapsed={collapsed} />
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 md:hidden transition-transform",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <Sidebar currentRole={store.currentRole} collapsed={false} />
      </aside>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 h-14 bg-card border-b border-border flex items-center px-4 gap-3 shadow-subtle z-10 no-print">
          {/* Mobile toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden h-8 w-8 p-0"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={16} />
          </Button>
          {/* Desktop collapse */}
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:flex h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <Menu size={16} /> : <X size={16} />}
          </Button>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="p-1.5 rounded-md bg-primary/15">
              <Store size={15} className="text-primary" />
            </div>
            <span className="font-bold font-display text-sm text-foreground hidden sm:block">
              ShopManager
            </span>
          </div>

          <div className="flex-1 min-w-0" />

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Print / Export */}
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs hidden sm:flex"
            onClick={() => window.print()}
            data-ocid="btn-print"
          >
            <Printer size={13} />
            Print
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-xs hidden sm:flex"
            onClick={() => window.print()}
            data-ocid="btn-export"
          >
            <Download size={13} />
            Export
          </Button>

          {/* Role selector */}
          <Select
            value={store.currentRole}
            onValueChange={(v) => store.setCurrentRole(v as UserRole)}
          >
            <SelectTrigger
              data-ocid="role-selector"
              className="h-8 w-36 text-xs border-border bg-muted/40"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="manager">Store Manager</SelectItem>
              <SelectItem value="storeKeeper">Store Keeper</SelectItem>
            </SelectContent>
          </Select>

          {/* User avatar */}
          <Avatar className="h-7 w-7 flex-shrink-0" data-ocid="user-avatar">
            <AvatarFallback
              className={cn(
                "text-xs font-bold bg-muted",
                ROLE_COLORS[store.currentRole],
              )}
            >
              {ROLE_LABELS[store.currentRole].slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-background">
          <StoreContext.Provider value={store}>
            {children}
          </StoreContext.Provider>
        </main>
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
}
