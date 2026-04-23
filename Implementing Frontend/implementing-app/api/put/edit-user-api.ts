import { userSchema } from "@/types/user";
import { api } from "..";

interface EditUserResponse {
  success: string;
}

export const editUser = async (
  userId: string,
  data: userSchema,
): Promise<EditUserResponse> => {
  try {
    const response = await api.put(`/users/${userId}`, data);
    return response.data;
  } catch (error) {
    console.error("Error editing user:", error);
    throw new Error("Failed to edit user");
  }
};
