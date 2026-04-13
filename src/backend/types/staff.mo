import Common "common";

module {
  public type Staff = {
    id : Common.EntityId;
    name : Text;
    role : Common.StaffRole;
    email : Text;
    phone : Text;
    joinDate : Common.Timestamp;
    status : Common.StaffStatus;
    salary : Nat;
    department : Text;
  };

  public type CreateStaffArgs = {
    name : Text;
    role : Common.StaffRole;
    email : Text;
    phone : Text;
    salary : Nat;
    department : Text;
  };

  public type UpdateStaffArgs = {
    id : Common.EntityId;
    name : Text;
    role : Common.StaffRole;
    email : Text;
    phone : Text;
    status : Common.StaffStatus;
    salary : Nat;
    department : Text;
  };
};
