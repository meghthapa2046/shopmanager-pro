import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/transaction";
import TxLib "../lib/transaction";

mixin (
  transactions : List.List<T.Transaction>,
  nextTransactionId : Nat,
) {
  public query func listTransactions() : async [T.Transaction] {
    Runtime.trap("not implemented");
  };

  public query func getTransaction(id : Common.EntityId) : async ?T.Transaction {
    Runtime.trap("not implemented");
  };

  public func createTransaction(args : T.CreateTransactionArgs) : async T.Transaction {
    Runtime.trap("not implemented");
  };

  public func updateTransactionStatus(args : T.UpdateTransactionStatusArgs) : async Bool {
    Runtime.trap("not implemented");
  };

  public func deleteTransaction(id : Common.EntityId) : async Bool {
    Runtime.trap("not implemented");
  };

  public query func getTransactionsByType(txType : Common.TransactionType) : async [T.Transaction] {
    Runtime.trap("not implemented");
  };

  public query func getTransactionsByDateRange(from : Common.Timestamp, to : Common.Timestamp) : async [T.Transaction] {
    Runtime.trap("not implemented");
  };

  public query func getSalesSummary() : async T.SalesSummary {
    Runtime.trap("not implemented");
  };

  public query func getPurchaseSummary() : async T.PurchaseSummary {
    Runtime.trap("not implemented");
  };
};
