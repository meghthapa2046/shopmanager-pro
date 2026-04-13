import Common "common";

module {
  public type Customer = {
    id : Common.EntityId;
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
    totalPurchases : Nat;
    balance : Int;
    loyaltyPoints : Nat;
  };

  public type CreateCustomerArgs = {
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
  };

  public type UpdateCustomerArgs = {
    id : Common.EntityId;
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
  };

  public type Supplier = {
    id : Common.EntityId;
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
    totalSupplied : Nat;
    balance : Int;
  };

  public type CreateSupplierArgs = {
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
  };

  public type UpdateSupplierArgs = {
    id : Common.EntityId;
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
  };
};
