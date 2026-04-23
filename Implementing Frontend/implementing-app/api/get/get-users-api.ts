import { User } from "@/types/user";
import { api } from "..";

export async function GetUsers(): Promise<User[]> {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    throw "Error fetching users";
  }
}
