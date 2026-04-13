import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/product";

module {
  public func listProducts(products : List.List<T.Product>) : [T.Product] {
    Runtime.trap("not implemented");
  };

  public func getProduct(products : List.List<T.Product>, id : Common.EntityId) : ?T.Product {
    Runtime.trap("not implemented");
  };

  public func createProduct(products : List.List<T.Product>, nextId : Nat, args : T.CreateProductArgs) : T.Product {
    Runtime.trap("not implemented");
  };

  public func updateProduct(products : List.List<T.Product>, args : T.UpdateProductArgs) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteProduct(products : List.List<T.Product>, id : Common.EntityId) : Bool {
    Runtime.trap("not implemented");
  };

  public func getLowStockProducts(products : List.List<T.Product>) : [T.Product] {
    Runtime.trap("not implemented");
  };

  public func getInventoryReport(products : List.List<T.Product>) : [T.InventoryReportItem] {
    Runtime.trap("not implemented");
  };

  public func listAdjustments(adjustments : List.List<T.StockAdjustment>) : [T.StockAdjustment] {
    Runtime.trap("not implemented");
  };

  public func createAdjustment(
    products : List.List<T.Product>,
    adjustments : List.List<T.StockAdjustment>,
    nextId : Nat,
    args : T.CreateStockAdjustmentArgs,
  ) : ?T.StockAdjustment {
    Runtime.trap("not implemented");
  };

  public func updateStock(products : List.List<T.Product>, productId : Common.EntityId, delta : Int) : Bool {
    Runtime.trap("not implemented");
  };
};
