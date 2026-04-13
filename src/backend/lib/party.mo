import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/party";

module {
  public func listCustomers(customers : List.List<T.Customer>) : [T.Customer] {
    Runtime.trap("not implemented");
  };

  public func getCustomer(customers : List.List<T.Customer>, id : Common.EntityId) : ?T.Customer {
    Runtime.trap("not implemented");
  };

  public func createCustomer(customers : List.List<T.Customer>, nextId : Nat, args : T.CreateCustomerArgs) : T.Customer {
    Runtime.trap("not implemented");
  };

  public func updateCustomer(customers : List.List<T.Customer>, args : T.UpdateCustomerArgs) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteCustomer(customers : List.List<T.Customer>, id : Common.EntityId) : Bool {
    Runtime.trap("not implemented");
  };

  public func listSuppliers(suppliers : List.List<T.Supplier>) : [T.Supplier] {
    Runtime.trap("not implemented");
  };

  public func getSupplier(suppliers : List.List<T.Supplier>, id : Common.EntityId) : ?T.Supplier {
    Runtime.trap("not implemented");
  };

  public func createSupplier(suppliers : List.List<T.Supplier>, nextId : Nat, args : T.CreateSupplierArgs) : T.Supplier {
    Runtime.trap("not implemented");
  };

  public func updateSupplier(suppliers : List.List<T.Supplier>, args : T.UpdateSupplierArgs) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteSupplier(suppliers : List.List<T.Supplier>, id : Common.EntityId) : Bool {
    Runtime.trap("not implemented");
  };
};
