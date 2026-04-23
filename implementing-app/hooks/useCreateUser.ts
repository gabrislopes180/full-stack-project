"use client";
import { createUser } from "@/api/post/post-user-api";
import { User, userSchema } from "@/types/user";
import { addToast } from "@heroui/toast";
import { useState } from "react";
import { useForm } from "react-hook-form";

export const useCreateUser = () => {
  const { register, handleSubmit, reset } = useForm<userSchema>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateUser = async (data: userSchema) => {
    console.log("Creating user:", data);
    if (!data.name || !data.email || !data.phone) {
      setError("All fields are required");
      return;
    }
    setError(null);

    try {
      setLoading(true);
      const userResponse = await createUser(data);

      addToast({
        title: userResponse.success,
        color: "success",
      });
      reset();
    } catch (error) {
      setError("Failed to create user");
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    handleCreateUser,
    error,
    loading,
  };
};
