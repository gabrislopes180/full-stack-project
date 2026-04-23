"use client";
import { Button } from "@heroui/button";
import { useGetUsers } from "@/hooks/useGetUsers";

export default function UpdateUserButton() {
  const { fetchUsers } = useGetUsers();
  return (
    <Button color="primary" className="w-1/3" onPress={() => fetchUsers()}>
      Update Users
    </Button>
  );
}
