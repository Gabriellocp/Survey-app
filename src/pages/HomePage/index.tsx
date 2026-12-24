import { useAuth } from "@/hooks/useAuth";
import AuthHomePage from "./AuthHomePage";
import UnauthenticatedHomePage from "./UnauthenticatedHomePage";

export default function HomePage() {
  const { user } = useAuth();
  return (
    user ? <AuthHomePage /> : <UnauthenticatedHomePage />
  )
}