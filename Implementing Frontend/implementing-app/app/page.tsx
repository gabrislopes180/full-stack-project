import { GetUsers } from "@/api/get/get-users-api";
import UserWidget from "@/components/userWidget";
import { CircularProgress } from "@heroui/progress";
import { Suspense } from "react";

export default async function Home() {
  const users = await GetUsers();

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center">
      <Suspense
        fallback={
          <div className=" w-24 mr-24">
            <CircularProgress aria-label="loading..." />
          </div>
        }
      >
        <UserWidget users={users} />
      </Suspense>
    </div>
  );
}
