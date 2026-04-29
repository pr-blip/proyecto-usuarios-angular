import { UserModel } from "./userModel";

export interface LoginModel {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  user:UserModel;
}
