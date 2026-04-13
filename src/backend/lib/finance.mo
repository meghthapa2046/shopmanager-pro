import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/finance";

module {
  public func listExpenses(expenses : List.List<T.Expense>) : [T.Expense] {
    Runtime.trap("not implemented");
  };

  public func getExpense(expenses : List.List<T.Expense>, id : Common.EntityId) : ?T.Expense {
    Runtime.trap("not implemented");
  };

  public func createExpense(expenses : List.List<T.Expense>, nextId : Nat, args : T.CreateExpenseArgs) : T.Expense {
    Runtime.trap("not implemented");
  };

  public func updateExpense(expenses : List.List<T.Expense>, args : T.UpdateExpenseArgs) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteExpense(expenses : List.List<T.Expense>, id : Common.EntityId) : Bool {
    Runtime.trap("not implemented");
  };

  public func getTotalExpenses(expenses : List.List<T.Expense>) : Nat {
    Runtime.trap("not implemented");
  };
};
