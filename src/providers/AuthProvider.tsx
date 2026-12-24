import { makeAuthService } from "@/api/factories/makeAuthService";
import { authStorage } from "@/api/lib/AuthStorage";
import type { IAuthUser, ISignInInput, ISignUpInput } from "@/types/auth";
import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useMemo, useState, type ReactNode } from "react";
interface IAuthContextProps {
  login: (data: ISignInInput) => Promise<void>,
  register: (data: ISignUpInput) => Promise<void>,
  logout: () => void,
  user?: IAuthUser | null,
  isLoading: boolean
}

export const AuthContext = createContext({} as IAuthContextProps);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(() => {
    try {
      return authStorage.get('accessToken') as string;
    } catch {
      return null
    }
  });
  const [user, setUser] = useState<IAuthUser | null>(null);
  const [authService] = useMemo(() => {
    return [makeAuthService()]
  }, [])
  useEffect(() => {
    if (!accessToken) {
      setUser(null)
      setIsLoading(false)
      return
    }
    setIsLoading(true);
    decode(accessToken);
    setIsLoading(false);
  }, [accessToken])
  useEffect(() => {
    const handleListen = (values: Record<string, string>) => {
      const accessToken = values['accessToken'] ?? null;
      setAccessToken(accessToken);
    }
    authStorage.subscribe(handleListen);
    return () => authStorage.unsubscribe(handleListen)
  }, [])
  const decode = (token: string) => {
    try {
      const userData = jwtDecode(token) as IAuthUser;
      setUser(userData)
    } catch {
      setUser(null)
    }
  }
  const handleLogin = async (data: ISignInInput) => {
    try {
      const { accessToken, refreshToken } = await authService.login(data);
      authStorage.set([
        ["accessToken", accessToken],
        ["refreshToken", refreshToken],
      ]);
    } catch (err) {
      authStorage.clear()
      throw err;
    }
  }
  const handleRegister = async (data: ISignUpInput) => {
    try {
      const { accessToken, refreshToken } = await authService.register(data);
      authStorage.set([
        ["accessToken", accessToken],
        ["refreshToken", refreshToken],
      ]);
    } catch (err) {
      authStorage.clear();

      throw err;
    }
  }
  const handleLogout = () => {
    authStorage.clear();
  }
  return (
    <AuthContext.Provider value={{
      user,
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  )
}