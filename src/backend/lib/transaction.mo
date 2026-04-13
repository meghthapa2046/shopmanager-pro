import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/transaction";

module {
  public func listTransactions(transactions : List.List<T.Transaction>) : [T.Transaction] {
    Runtime.trap("not implemented");
  };

  public func getTransaction(transactions : List.List<T.Transaction>, id : Common.EntityId) : ?T.Transaction {
    Runtime.trap("not implemented");
  };

  public func createTransaction(transactions : List.List<T.Transaction>, nextId : Nat, args : T.CreateTransactionArgs) : T.Transaction {
    Runtime.trap("not implemented");
  };

  public func updateTransactionStatus(transactions : List.List<T.Transaction>, args : T.UpdateTransactionStatusArgs) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteTransaction(transactions : List.List<T.Transaction>, id : Common.EntityId) : Bool {
    Runtime.trap("not implemented");
  };

  public func getTransactionsByType(transactions : List.List<T.Transaction>, txType : Common.TransactionType) : [T.Transaction] {
    Runtime.trap("not implemented");
  };

  public func getTransactionsByDateRange(transactions : List.List<T.Transaction>, from : Common.Timestamp, to : Common.Timestamp) : [T.Transaction] {
    Runtime.trap("not implemented");
  };

  public func getSalesSummary(transactions : List.List<T.Transaction>) : T.SalesSummary {
    Runtime.trap("not implemented");
  };

  public func getPurchaseSummary(transactions : List.List<T.Transaction>) : T.PurchaseSummary {
    Runtime.trap("not implemented");
  };

  public func getProfitLoss(transactions : List.List<T.Transaction>, totalExpenses : Nat) : T.ProfitLoss {
    Runtime.trap("not implemented");
  };
};
