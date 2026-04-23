import { api } from "..";

export const deleteUser = async (userId: string) => {
  try {
    const response = await api.delete(`/users/${userId}`);
    return {
      success: "User deleted successfully",
      data: response.data,
    };
  } catch (error) {
    throw new Error("Failed to delete user");
  }
};
