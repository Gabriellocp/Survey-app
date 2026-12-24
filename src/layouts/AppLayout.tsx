import { Outlet } from "react-router";
import { AppHeader } from "../components/app/Header";

export default function AppLayout() {
  return (
    <div className="w-svw h-svh flex flex-col flex-1">
      <AppHeader />
      <Outlet />
    </div>
  )
}