import List "mo:core/List";
import PartyT "types/party";
import StaffT "types/staff";

module {
  // ── Old type definitions (from previous deployment) ──────────────────────
  type EntityId = Nat;
  type Timestamp = Int;
  type StaffRole = { #admin; #manager; #storeKeeper };
  type StaffStatus = { #active; #inactive };

  type OldCustomer = {
    id : EntityId;
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
    totalPurchases : Nat;
    balance : Int;
  };

  type OldStaff = {
    id : EntityId;
    name : Text;
    role : StaffRole;
    email : Text;
    phone : Text;
    joinDate : Timestamp;
    status : StaffStatus;
  };

  // ── Old actor stable state ────────────────────────────────────────────────
  type OldActor = {
    customers : List.List<OldCustomer>;
    staff : List.List<OldStaff>;
  };

  // ── New actor stable state (fields being migrated) ────────────────────────
  type NewActor = {
    customers : List.List<PartyT.Customer>;
    staff : List.List<StaffT.Staff>;
  };

  public func run(old : OldActor) : NewActor {
    let customers = old.customers.map<OldCustomer, PartyT.Customer>(
      func(c) { { c with loyaltyPoints = 0 } }
    );
    let staff = old.staff.map<OldStaff, StaffT.Staff>(
      func(s) { { s with salary = 0; department = "" } }
    );
    { customers; staff };
  };
};
