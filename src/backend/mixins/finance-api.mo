import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import TxT "../types/transaction";
import T "../types/finance";
import FinanceLib "../lib/finance";
import TxLib "../lib/transaction";

mixin (
  expenses : List.List<T.Expense>,
  transactions : List.List<TxT.Transaction>,
  nextExpenseId : Nat,
) {
  public query func listExpenses() : async [T.Expense] {
    Runtime.trap("not implemented");
  };

  public query func getExpense(id : Common.EntityId) : async ?T.Expense {
    Runtime.trap("not implemented");
  };

  public func createExpense(args : T.CreateExpenseArgs) : async T.Expense {
    Runtime.trap("not implemented");
  };

  public func updateExpense(args : T.UpdateExpenseArgs) : async Bool {
    Runtime.trap("not implemented");
  };

  public func deleteExpense(id : Common.EntityId) : async Bool {
    Runtime.trap("not implemented");
  };

  public query func getProfitLoss() : async TxT.ProfitLoss {
    Runtime.trap("not implemented");
  };
};
