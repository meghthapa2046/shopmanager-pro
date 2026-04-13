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
import { Building2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Column } from "../components/DataTable";
import { DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import type { Supplier } from "../types";

function fmt(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}

const COLUMNS: Column<Supplier>[] = [
  {
    key: "name",
    header: "Company Name",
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
    header: "Total Supplied",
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
    header: "Balance Due",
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

type SupplierForm = Omit<
  Supplier,
  "id" | "createdAt" | "totalPurchases" | "totalPaid" | "balance"
>;

const emptyForm: SupplierForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
};

export default function Suppliers() {
  const { suppliers, addSupplier } = useStoreContext();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<SupplierForm>(emptyForm);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Supplier name is required");
      return;
    }
    addSupplier({ ...form, totalPurchases: 0, totalPaid: 0, balance: 0 });
    toast.success(`Supplier "${form.name}" added successfully`);
    setForm(emptyForm);
    setOpen(false);
  }

  const totalOwed = suppliers.reduce((s, sup) => s + sup.balance, 0);
  const totalSupplied = suppliers.reduce((s, sup) => s + sup.totalPurchases, 0);

  return (
    <div className="p-6">
      <PageHeader
        title="Suppliers"
        subtitle={`${suppliers.length} suppliers · ${fmt(totalSupplied)} total supplied · ${fmt(totalOwed)} balance due`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Suppliers" },
        ]}
        actions={
          <Button
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={() => setOpen(true)}
            data-ocid="btn-add-supplier"
          >
            <Building2 size={13} />
            Add Supplier
          </Button>
        }
      />

      <div className="bg-card border border-border rounded-md p-4">
        <DataTable
          data={suppliers}
          columns={COLUMNS}
          searchPlaceholder="Search by name, email, city..."
          searchKeys={["name", "email", "phone", "city"]}
          pageSize={10}
          emptyMessage="No suppliers yet. Add your first supplier."
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg" data-ocid="dialog-add-supplier">
          <DialogHeader>
            <DialogTitle className="font-display">Add New Supplier</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label htmlFor="s-name" className="text-xs">
                  Company Name *
                </Label>
                <Input
                  id="s-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="TechSource Global"
                  className="h-8 text-sm bg-muted/40"
                  required
                  data-ocid="input-supplier-name"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="s-email" className="text-xs">
                  Email
                </Label>
                <Input
                  id="s-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="orders@supplier.com"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-supplier-email"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="s-phone" className="text-xs">
                  Phone
                </Label>
                <Input
                  id="s-phone"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="+1 800-XXXX"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-supplier-phone"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="s-city" className="text-xs">
                  City
                </Label>
                <Input
                  id="s-city"
                  value={form.city}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, city: e.target.value }))
                  }
                  placeholder="San Jose"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-supplier-city"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="s-address" className="text-xs">
                  Address
                </Label>
                <Input
                  id="s-address"
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="10 Industrial Park"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-supplier-address"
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
                data-ocid="btn-cancel-supplier"
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" data-ocid="btn-save-supplier">
                Add Supplier
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
