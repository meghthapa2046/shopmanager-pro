import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Column } from "../components/DataTable";
import { DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import type { Customer } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

const COLUMNS: Column<Customer>[] = [
  {
    key: "name",
    header: "Name",
    render: (r) => (
      <span className="font-medium text-foreground">{r.name}</span>
    ),
  },
  { key: "phone", header: "Phone" },
  { key: "email", header: "Email" },
  {
    key: "city",
    header: "City",
    render: (r) => <span className="text-muted-foreground">{r.city}</span>,
  },
  {
    key: "totalPurchases",
    header: "Total Purchases",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.totalPurchases)}</span>,
  },
  {
    key: "totalPaid",
    header: "Total Paid",
    align: "right",
    render: (r) => <span className="font-mono">{fmt(r.totalPaid)}</span>,
  },
  {
    key: "balance",
    header: "Balance",
    align: "right",
    render: (r) =>
      r.balance > 0 ? (
        <span className="text-destructive font-medium font-mono">
          {fmt(r.balance)}
        </span>
      ) : (
        <span className="text-accent text-xs">Cleared</span>
      ),
  },
  {
    key: "createdAt",
    header: "Since",
    render: (r) => (
      <span className="text-muted-foreground text-xs">{r.createdAt}</span>
    ),
  },
];

type CustomerForm = Omit<
  Customer,
  "id" | "createdAt" | "totalPurchases" | "totalPaid" | "balance"
>;

const emptyForm: CustomerForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
};

export default function Customers() {
  const { customers, addCustomer } = useStoreContext();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<CustomerForm>(emptyForm);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Customer name is required");
      return;
    }
    addCustomer({ ...form, totalPurchases: 0, totalPaid: 0, balance: 0 });
    toast.success(`Customer "${form.name}" added successfully`);
    setForm(emptyForm);
    setOpen(false);
  }

  const totalBalance = customers.reduce((s, c) => s + c.balance, 0);
  const totalRevenue = customers.reduce((s, c) => s + c.totalPurchases, 0);

  return (
    <div className="p-6">
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} customers · ${fmt(totalRevenue)} total revenue · ${fmt(totalBalance)} outstanding`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Customers" },
        ]}
        actions={
          <Button
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={() => setOpen(true)}
            data-ocid="btn-add-customer"
          >
            <UserPlus size={13} />
            Add Customer
          </Button>
        }
      />

      <div className="bg-card border border-border rounded-md p-4">
        <DataTable
          data={customers}
          columns={COLUMNS}
          searchPlaceholder="Search by name, email, phone..."
          searchKeys={["name", "email", "phone", "city"]}
          pageSize={10}
          emptyMessage="No customers yet. Add your first customer."
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg" data-ocid="dialog-add-customer">
          <DialogHeader>
            <DialogTitle className="font-display">Add New Customer</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label htmlFor="c-name" className="text-xs">
                  Full Name *
                </Label>
                <Input
                  id="c-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Alice Cooper"
                  className="h-8 text-sm bg-muted/40"
                  required
                  data-ocid="input-customer-name"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="c-email" className="text-xs">
                  Email
                </Label>
                <Input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="alice@example.com"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-customer-email"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="c-phone" className="text-xs">
                  Phone
                </Label>
                <Input
                  id="c-phone"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="+1 555-0000"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-customer-phone"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="c-city" className="text-xs">
                  City
                </Label>
                <Input
                  id="c-city"
                  value={form.city}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, city: e.target.value }))
                  }
                  placeholder="New York"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-customer-city"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="c-address" className="text-xs">
                  Address
                </Label>
                <Input
                  id="c-address"
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="123 Main St"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-customer-address"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setForm(emptyForm);
                  setOpen(false);
                }}
                data-ocid="btn-cancel-customer"
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" data-ocid="btn-save-customer">
                Add Customer
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
