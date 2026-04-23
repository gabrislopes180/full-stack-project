import { userSchema } from "@/types/user";
import { api } from "..";

export const createUser = async (userPayload: userSchema) => {
  try {
    const response = await api.post("/users", {
      name: userPayload.name,
      email: userPayload.email,
      phone: userPayload.phone,
    });
    return {
      success: "User created successfully",
      data: response.data,
    };
  } catch (error) {
    throw new Error("Failed to create user");
  }
};
