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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Column } from "../components/DataTable";
import { DataTable } from "../components/DataTable";
import { useStoreContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import type { Staff as StaffMember, StaffRole } from "../types";

const COLUMNS: Column<StaffMember>[] = [
  {
    key: "name",
    header: "Name",
    render: (r) => (
      <span className="font-medium text-foreground">{r.name}</span>
    ),
  },
  {
    key: "role",
    header: "Role",
    render: (r) => <StatusBadge status={r.role} />,
  },
  { key: "email", header: "Email" },
  { key: "phone", header: "Phone" },
  {
    key: "department",
    header: "Dept",
    render: (r) => (
      <span className="text-muted-foreground text-xs">{r.department}</span>
    ),
  },
  {
    key: "salary",
    header: "Salary",
    align: "right",
    render: (r) => (
      <span className="font-mono text-sm">${r.salary.toLocaleString()}</span>
    ),
  },
  {
    key: "joinDate",
    header: "Joined",
    render: (r) => (
      <span className="text-muted-foreground text-xs">{r.joinDate}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <StatusBadge status={r.status} />,
  },
];

type StaffForm = Omit<StaffMember, "id">;

const emptyForm: StaffForm = {
  name: "",
  email: "",
  phone: "",
  role: "cashier",
  department: "",
  salary: 0,
  joinDate: new Date().toISOString().split("T")[0],
  status: "active",
  address: "",
};

export default function StaffPage() {
  const { staff, addStaff } = useStoreContext();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<StaffForm>(emptyForm);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Staff name is required");
      return;
    }
    addStaff(form);
    toast.success(`Staff member "${form.name}" added successfully`);
    setForm(emptyForm);
    setOpen(false);
  }

  const activeCount = staff.filter((s) => s.status === "active").length;
  const totalPayroll = staff.reduce((sum, s) => sum + s.salary, 0);

  return (
    <div className="p-6">
      <PageHeader
        title="Staff Management"
        subtitle={`${staff.length} staff members · ${activeCount} active · $${totalPayroll.toLocaleString()} monthly payroll`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Staff" },
        ]}
        actions={
          <Button
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={() => setOpen(true)}
            data-ocid="btn-add-staff"
          >
            <UserPlus size={13} />
            Add Staff
          </Button>
        }
      />

      <div className="bg-card border border-border rounded-md p-4">
        <DataTable
          data={staff}
          columns={COLUMNS}
          searchPlaceholder="Search by name, email, department..."
          searchKeys={["name", "email", "department", "role"]}
          pageSize={10}
          emptyMessage="No staff members yet."
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg" data-ocid="dialog-add-staff">
          <DialogHeader>
            <DialogTitle className="font-display">Add Staff Member</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label htmlFor="st-name" className="text-xs">
                  Full Name *
                </Label>
                <Input
                  id="st-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Jane Smith"
                  className="h-8 text-sm bg-muted/40"
                  required
                  data-ocid="input-staff-name"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-email" className="text-xs">
                  Email
                </Label>
                <Input
                  id="st-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="jane@store.com"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-staff-email"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-phone" className="text-xs">
                  Phone
                </Label>
                <Input
                  id="st-phone"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="+1 555-0000"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-staff-phone"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-role" className="text-xs">
                  Role *
                </Label>
                <Select
                  value={form.role}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, role: v as StaffRole }))
                  }
                >
                  <SelectTrigger
                    id="st-role"
                    className="h-8 text-sm bg-muted/40 border-border"
                    data-ocid="select-staff-role"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="storekeeper">Store Keeper</SelectItem>
                    <SelectItem value="cashier">Cashier</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-dept" className="text-xs">
                  Department
                </Label>
                <Input
                  id="st-dept"
                  value={form.department}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, department: e.target.value }))
                  }
                  placeholder="Sales"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-staff-dept"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-salary" className="text-xs">
                  Monthly Salary ($)
                </Label>
                <Input
                  id="st-salary"
                  type="number"
                  min={0}
                  value={form.salary || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, salary: Number(e.target.value) }))
                  }
                  placeholder="3000"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-staff-salary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-join" className="text-xs">
                  Join Date
                </Label>
                <Input
                  id="st-join"
                  type="date"
                  value={form.joinDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, joinDate: e.target.value }))
                  }
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-staff-joindate"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="st-status" className="text-xs">
                  Status
                </Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm((f) => ({
                      ...f,
                      status: v as "active" | "inactive",
                    }))
                  }
                >
                  <SelectTrigger
                    id="st-status"
                    className="h-8 text-sm bg-muted/40 border-border"
                    data-ocid="select-staff-status"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <Label htmlFor="st-address" className="text-xs">
                  Address
                </Label>
                <Input
                  id="st-address"
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="123 Staff St, NY"
                  className="h-8 text-sm bg-muted/40"
                  data-ocid="input-staff-address"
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
                data-ocid="btn-cancel-staff"
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" data-ocid="btn-save-staff">
                Add Staff Member
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
