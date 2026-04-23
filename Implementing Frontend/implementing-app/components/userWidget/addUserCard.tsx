"use client";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Card, CardBody, CardHeader, CardFooter } from "@heroui/card";
import { useCreateUser } from "@/hooks/useCreateUser";
import { User } from "@/types/user";

export default function AddUserCard() {
  const { handleSubmit, handleCreateUser, register, loading, error } =
    useCreateUser();
  return (
    <form onSubmit={handleSubmit(handleCreateUser)}>
      <Card className="flex flex-col justify-center gap-4 p-4">
        <CardHeader>
          <h3 className="text-lg font-bold">Add User</h3>
        </CardHeader>
        <CardBody className="flex flex-col gap-4">
          <Input placeholder="Name" {...register("name")} />
          <Input placeholder="Email" {...register("email")} />
          <Input placeholder="Phone" {...register("phone")} />
        </CardBody>
        <CardFooter className="flex flex-col items-start gap-2">
          <Button
            color="primary"
            isLoading={loading}
            className="self-start w-1/2"
            type="submit"
          >
            Add User
          </Button>
          <span>
            {error && <p className="text-red-500 text-xs">{error}</p>}
          </span>
        </CardFooter>
      </Card>
    </form>
  );
}
