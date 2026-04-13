import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/product";
import ProductLib "../lib/product";

mixin (
  products : List.List<T.Product>,
  stockAdjustments : List.List<T.StockAdjustment>,
  nextProductId : Nat,
  nextAdjustmentId : Nat,
) {
  public query func listProducts() : async [T.Product] {
    Runtime.trap("not implemented");
  };

  public query func getProduct(id : Common.EntityId) : async ?T.Product {
    Runtime.trap("not implemented");
  };

  public func createProduct(args : T.CreateProductArgs) : async T.Product {
    Runtime.trap("not implemented");
  };

  public func updateProduct(args : T.UpdateProductArgs) : async Bool {
    Runtime.trap("not implemented");
  };

  public func deleteProduct(id : Common.EntityId) : async Bool {
    Runtime.trap("not implemented");
  };

  public query func getLowStockProducts() : async [T.Product] {
    Runtime.trap("not implemented");
  };

  public query func getInventoryReport() : async [T.InventoryReportItem] {
    Runtime.trap("not implemented");
  };

  public query func listStockAdjustments() : async [T.StockAdjustment] {
    Runtime.trap("not implemented");
  };

  public func createStockAdjustment(args : T.CreateStockAdjustmentArgs) : async ?T.StockAdjustment {
    Runtime.trap("not implemented");
  };
};
