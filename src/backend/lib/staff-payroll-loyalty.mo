import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/staff-payroll-loyalty";
import PartyT "../types/party";

module {
  public func createPayrollRecord(
    payrollRecords : List.List<T.PayrollRecord>,
    nextId : Nat,
    args : T.CreatePayrollRecordArgs,
  ) : T.PayrollRecord {
    Runtime.trap("not implemented");
  };

  public func listPayrollRecords(
    payrollRecords : List.List<T.PayrollRecord>,
    staffId : Common.EntityId,
  ) : [T.PayrollRecord] {
    Runtime.trap("not implemented");
  };

  public func createLoyaltyTransaction(
    loyaltyTransactions : List.List<T.LoyaltyTransaction>,
    customers : List.List<PartyT.Customer>,
    nextId : Nat,
    args : T.CreateLoyaltyTransactionArgs,
  ) : T.LoyaltyTransaction {
    Runtime.trap("not implemented");
  };

  public func getCustomerLoyaltyBalance(
    customers : List.List<PartyT.Customer>,
    customerId : Common.EntityId,
  ) : ?Nat {
    Runtime.trap("not implemented");
  };
};
