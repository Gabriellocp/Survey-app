import type { IHttpClient } from "@/api/lib/http/httpClient";
import { type IAuthTokens, type ISignInInput, type ISignUpInput } from "@/types/auth";

class AuthService {
  private readonly path = 'auth';
  private readonly httpClient;
  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient
  }
  login(data: ISignInInput) {
    return this.httpClient.post<IAuthTokens>(`${this.path}/signIn`, data)
  }
  register(data: ISignUpInput) {
    return this.httpClient.post<IAuthTokens>(`${this.path}/signUp`, data)
  }
}

export default AuthService;