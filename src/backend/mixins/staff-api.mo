import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/staff";
import StaffLib "../lib/staff";

mixin (
  staff : List.List<T.Staff>,
  nextStaffId : Nat,
) {
  public query func listStaff() : async [T.Staff] {
    Runtime.trap("not implemented");
  };

  public query func getStaff(id : Common.EntityId) : async ?T.Staff {
    Runtime.trap("not implemented");
  };

  public func createStaff(args : T.CreateStaffArgs) : async T.Staff {
    Runtime.trap("not implemented");
  };

  public func updateStaff(args : T.UpdateStaffArgs) : async Bool {
    Runtime.trap("not implemented");
  };

  public func deleteStaff(id : Common.EntityId) : async Bool {
    Runtime.trap("not implemented");
  };
};
