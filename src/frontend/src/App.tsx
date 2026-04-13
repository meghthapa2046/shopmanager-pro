import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Sales = lazy(() => import("./pages/Sales"));
const NewSale = lazy(() => import("./pages/NewSale"));
const Purchases = lazy(() => import("./pages/Purchases"));
const NewPurchase = lazy(() => import("./pages/NewPurchase"));
const Returns = lazy(() => import("./pages/Returns"));
const Inventory = lazy(() => import("./pages/Inventory"));
const StockAdjust = lazy(() => import("./pages/StockAdjust"));
const Reports = lazy(() => import("./pages/Reports"));
const ReportSales = lazy(() => import("./pages/ReportSales"));
const ReportPurchases = lazy(() => import("./pages/ReportPurchases"));
const ReportStock = lazy(() => import("./pages/ReportStock"));
const ReportProfitLoss = lazy(() => import("./pages/ReportProfitLoss"));
const Customers = lazy(() => import("./pages/Customers"));
const Suppliers = lazy(() => import("./pages/Suppliers"));
const Staff = lazy(() => import("./pages/Staff"));
const Payroll = lazy(() => import("./pages/Payroll"));
const CustomerLoyalty = lazy(() => import("./pages/CustomerLoyalty"));
const Settings = lazy(() => import("./pages/Settings"));

function PageLoader() {
  return (
    <div className="p-6 flex flex-col gap-4">
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});
const salesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sales",
  component: Sales,
});
const newSaleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sales/new",
  component: NewSale,
});
const purchasesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/purchases",
  component: Purchases,
});
const newPurchaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/purchases/new",
  component: NewPurchase,
});
const returnsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/returns",
  component: Returns,
});
const inventoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory",
  component: Inventory,
});
const stockAdjustRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory/adjust",
  component: StockAdjust,
});
const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: Reports,
});
const reportSalesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports/sales",
  component: ReportSales,
});
const reportPurchasesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports/purchases",
  component: ReportPurchases,
});
const reportStockRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports/stock",
  component: ReportStock,
});
const reportProfitLossRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports/profit-loss",
  component: ReportProfitLoss,
});
const customersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customers",
  component: Customers,
});
const suppliersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suppliers",
  component: Suppliers,
});
const staffRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/staff",
  component: Staff,
});
const payrollRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payroll",
  component: Payroll,
});
const customerLoyaltyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customers/loyalty",
  component: CustomerLoyalty,
});
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: Settings,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  salesRoute,
  newSaleRoute,
  purchasesRoute,
  newPurchaseRoute,
  returnsRoute,
  inventoryRoute,
  stockAdjustRoute,
  reportsRoute,
  reportSalesRoute,
  reportPurchasesRoute,
  reportStockRoute,
  reportProfitLossRoute,
  customersRoute,
  customerLoyaltyRoute,
  suppliersRoute,
  staffRoute,
  payrollRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
