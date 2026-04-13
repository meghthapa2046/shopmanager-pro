module {
  public type EntityId = Nat;
  public type Timestamp = Int;

  public type ProductStatus = { #active; #inactive; #discontinued };
  public type TransactionType = { #sale; #purchase; #saleReturn; #purchaseReturn };
  public type TransactionStatus = { #pending; #completed; #cancelled };
  public type AdjustmentType = { #in_; #out; #correction };
  public type StaffRole = { #admin; #manager; #storeKeeper };
  public type StaffStatus = { #active; #inactive };
};
