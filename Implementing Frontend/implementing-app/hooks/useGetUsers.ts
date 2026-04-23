"use client";
import { GetUsers } from "@/api/get/get-users-api";
import { User } from "@/types/user";
import { useEffect, useState } from "react";

export const useGetUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [isMounted, setIsMounted] = useState(false);

  const fetchUsers = async () => {
    console.log("Fetching users...");
    try {
      setLoading(true);

      const users = await GetUsers();
      setUsers(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Failed to fetch users");
      return [];
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers();
    setIsMounted(true);
  }, []);

  return { users, loading, isMounted, error, fetchUsers };
};
