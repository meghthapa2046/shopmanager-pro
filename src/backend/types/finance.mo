import Common "common";

module {
  public type Expense = {
    id : Common.EntityId;
    category : Text;
    description : Text;
    amount : Nat;
    date : Common.Timestamp;
  };

  public type CreateExpenseArgs = {
    category : Text;
    description : Text;
    amount : Nat;
  };

  public type UpdateExpenseArgs = {
    id : Common.EntityId;
    category : Text;
    description : Text;
    amount : Nat;
  };
};
