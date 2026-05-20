export interface UserAccount {
  id: string;
  username: string;
  name: string;
  role: "admin" | "user";
  password?: string;
  createdAt: string;
}
