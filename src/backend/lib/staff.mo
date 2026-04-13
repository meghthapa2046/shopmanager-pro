import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import T "../types/staff";

module {
  public func listStaff(staff : List.List<T.Staff>) : [T.Staff] {
    Runtime.trap("not implemented");
  };

  public func getStaff(staff : List.List<T.Staff>, id : Common.EntityId) : ?T.Staff {
    Runtime.trap("not implemented");
  };

  public func createStaff(staff : List.List<T.Staff>, nextId : Nat, args : T.CreateStaffArgs) : T.Staff {
    Runtime.trap("not implemented");
  };

  public func updateStaff(staff : List.List<T.Staff>, args : T.UpdateStaffArgs) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteStaff(staff : List.List<T.Staff>, id : Common.EntityId) : Bool {
    Runtime.trap("not implemented");
  };
};
