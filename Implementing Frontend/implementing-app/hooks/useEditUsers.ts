"use client";
import { editUser } from "@/api/put/edit-user-api";
import { User, userSchema } from "@/types/user";
import { addToast } from "@heroui/toast";
import { useState } from "react";
import { useForm } from "react-hook-form";

export const useEditUser = (closeModal: () => void) => {
  const { register, handleSubmit, reset } = useForm<userSchema>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEditUser = async (data: User) => {
    if (!data.name || !data.email || !data.phone) {
      setError("Alt least one field required");
      return;
    }
    setError(null);

    try {
      console.log("updating user:", data);
      setLoading(true);
      const userResponse = await editUser(data.id, {
        name: data.name,
        email: data.email,
        phone: data.phone,
      });

      addToast({
        title: userResponse.success || "User updated successfully!",
        color: "success",
      });
      reset();
      closeModal();
    } catch (error) {
      setError("Failed to edit user");
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    handleEditUser,
    error,
    loading,
  };
};
