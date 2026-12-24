import { httpClient } from "@/api/lib/http/axiosHttpClient";
import AuthService from "../services/AuthService";

export function makeAuthService() {
  return new AuthService(httpClient)
}