import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/staff-payroll-loyalty";
import PartyT "../types/party";
import PayrollLoyaltyLib "../lib/staff-payroll-loyalty";

mixin (
  payrollRecords : List.List<T.PayrollRecord>,
  loyaltyTransactions : List.List<T.LoyaltyTransaction>,
  customers : List.List<PartyT.Customer>,
  nextPayrollId : Nat,
  nextLoyaltyTxId : Nat,
) {
  public func createPayrollRecord(args : T.CreatePayrollRecordArgs) : async T.PayrollRecord {
    Runtime.trap("not implemented");
  };

  public query func listPayrollRecords(staffId : Common.EntityId) : async [T.PayrollRecord] {
    Runtime.trap("not implemented");
  };

  public func createLoyaltyTransaction(args : T.CreateLoyaltyTransactionArgs) : async T.LoyaltyTransaction {
    Runtime.trap("not implemented");
  };

  public query func getCustomerLoyaltyBalance(customerId : Common.EntityId) : async ?Nat {
    Runtime.trap("not implemented");
  };
};
