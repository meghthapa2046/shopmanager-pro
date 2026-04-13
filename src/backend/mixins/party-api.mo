import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/party";
import PartyLib "../lib/party";

mixin (
  customers : List.List<T.Customer>,
  suppliers : List.List<T.Supplier>,
  nextCustomerId : Nat,
  nextSupplierId : Nat,
) {
  public query func listCustomers() : async [T.Customer] {
    Runtime.trap("not implemented");
  };

  public query func getCustomer(id : Common.EntityId) : async ?T.Customer {
    Runtime.trap("not implemented");
  };

  public func createCustomer(args : T.CreateCustomerArgs) : async T.Customer {
    Runtime.trap("not implemented");
  };

  public func updateCustomer(args : T.UpdateCustomerArgs) : async Bool {
    Runtime.trap("not implemented");
  };

  public func deleteCustomer(id : Common.EntityId) : async Bool {
    Runtime.trap("not implemented");
  };

  public query func listSuppliers() : async [T.Supplier] {
    Runtime.trap("not implemented");
  };

  public query func getSupplier(id : Common.EntityId) : async ?T.Supplier {
    Runtime.trap("not implemented");
  };

  public func createSupplier(args : T.CreateSupplierArgs) : async T.Supplier {
    Runtime.trap("not implemented");
  };

  public func updateSupplier(args : T.UpdateSupplierArgs) : async Bool {
    Runtime.trap("not implemented");
  };

  public func deleteSupplier(id : Common.EntityId) : async Bool {
    Runtime.trap("not implemented");
  };
};
