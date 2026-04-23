import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Avatar } from "@heroui/avatar";
import { User } from "@/types/user";
import EditUserModal from "../EditUserModal";
import DeleteUserModal from "../DeleteUserModal";
import UpdateUserButton from "./updateUserButton";

type UserListProps = {
  UserList: User[];
};

const avatar = [
  "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  "https://i.pravatar.cc/150?u=a04258a2462d826712d",
  "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  "https://i.pravatar.cc/150?u=a04258114e29026302d",
  "https://i.pravatar.cc/150?u=a04258114e29026702d",
  "https://i.pravatar.cc/150?u=a04258114e29026708c",
];

export default function UserList({ UserList }: UserListProps) {
  return (
    <section className=" w-81 h-full overflow-y-auto rounded-lg">
      {UserList.map((user) => (
        <div key={user.id} className="mb-4 p-5">
          <Card>
            <CardHeader className="flex gap-3">
              <Avatar
                src={avatar[Math.floor(Math.random() * avatar.length)]}
                alt={user.name}
              />
              <div className="flex flex-col">
                <h3>{user.name}</h3>
                <p className="text-xs text-zinc-500">{user.email}</p>
              </div>
            </CardHeader>
            <CardBody>
              <div className="flex justify-between items-center">
                <p>Phone</p>
                <p className="text-xs text-zinc-500">{user.phone}</p>
              </div>
            </CardBody>
            <CardFooter>
              <div className="flex gap-2 ml-auto text-xs">
                <EditUserModal user={user} />

                <DeleteUserModal userId={user.id} />
              </div>
            </CardFooter>
          </Card>
        </div>
      ))}
      <UpdateUserButton />
    </section>
  );
}
