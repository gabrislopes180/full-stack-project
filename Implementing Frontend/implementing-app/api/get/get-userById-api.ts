import { User, userSchema } from "@/types/user";
import { api } from "..";

export const GetUserById = async (id: string): Promise<User> => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Failed to get user by ID");
  }
};
