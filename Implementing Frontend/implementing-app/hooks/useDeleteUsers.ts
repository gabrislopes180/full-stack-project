"use client";
import { deleteUser } from "@/api/delete/delete-user-api";
import { addToast } from "@heroui/toast";
import { useState } from "react";

export const useDeleteUser = (onClose: () => void) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteUser = async (userId: string) => {
    setLoading(true);

    try {
      const response = await deleteUser(userId);
      addToast({
        title: response.success,
        color: "success",
      });
      onClose();
    } catch (err) {
      setError("Failed to delete user");
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  return {
    handleDeleteUser,
    error,
    loading,
  };
};
