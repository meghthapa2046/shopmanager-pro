import Common "common";

module {
  public type Product = {
    id : Common.EntityId;
    name : Text;
    sku : Text;
    category : Text;
    price : Nat;
    costPrice : Nat;
    stock : Nat;
    reorderLevel : Nat;
    status : Common.ProductStatus;
  };

  public type CreateProductArgs = {
    name : Text;
    sku : Text;
    category : Text;
    price : Nat;
    costPrice : Nat;
    stock : Nat;
    reorderLevel : Nat;
    status : Common.ProductStatus;
  };

  public type UpdateProductArgs = {
    id : Common.EntityId;
    name : Text;
    sku : Text;
    category : Text;
    price : Nat;
    costPrice : Nat;
    reorderLevel : Nat;
    status : Common.ProductStatus;
  };

  public type StockAdjustment = {
    id : Common.EntityId;
    productId : Common.EntityId;
    adjustmentType : Common.AdjustmentType;
    quantity : Nat;
    reason : Text;
    date : Common.Timestamp;
  };

  public type CreateStockAdjustmentArgs = {
    productId : Common.EntityId;
    adjustmentType : Common.AdjustmentType;
    quantity : Nat;
    reason : Text;
  };

  public type InventoryReportItem = {
    product : Product;
    stockValue : Nat;
  };
};
