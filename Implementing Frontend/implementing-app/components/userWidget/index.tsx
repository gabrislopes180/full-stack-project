import AddUserCard from "./addUserCard";
import UserList from "./userList";
import { User } from "@/types/user";

type UserWidgetProps = {
  users: User[];
};

export default function UserWidget({ users }: UserWidgetProps) {
  return (
    <div className=" w-[70%] h-[50%] flex justify-between items-center p-5 ">
      <AddUserCard />

      <div className="h-81 flex flex-col space-y-3">
        <UserList UserList={users} />
      </div>

      {users.length < 1 && <p>No users found.</p>}
    </div>
  );
}
