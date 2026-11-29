import api from "./api";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../types/auth";
//export makes the function available to other files
//declares constant whose value is in the arrow function
// async: Means the function performs asynchronous work.
// Why? Because an HTTP request takes time. We don't want the application to freeze while waiting for the backend.
//It means the function expects an object matching the RegisterRequest interface.
//Promise means the result will arrive asynchronously.
//AuthResponse describes the structure of that result.
export const registerUser = async (data: RegisterRequest): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/api/auth/register",data); //data : request body
  return response.data; //response body has .data, .status,.headers
};

//api – our configured Axios instance.


export const loginUser = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/api/auth/login",data);
  return response.data;
};