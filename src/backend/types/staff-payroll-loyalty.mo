import Common "common";

module {
  public type PayrollRecord = {
    id : Common.EntityId;
    staffId : Common.EntityId;
    amount : Nat;
    period : Text;
    paidAt : Common.Timestamp;
    note : Text;
  };

  public type CreatePayrollRecordArgs = {
    staffId : Common.EntityId;
    amount : Nat;
    period : Text;
    note : Text;
  };

  public type LoyaltyTransaction = {
    id : Common.EntityId;
    customerId : Common.EntityId;
    points : Int;
    reason : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateLoyaltyTransactionArgs = {
    customerId : Common.EntityId;
    points : Int;
    reason : Text;
  };
};
