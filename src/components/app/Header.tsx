import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { useAuth } from "@/hooks/useAuth";
import { DoorOpen, Menu } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../ui/Button";
import { AIFormMascot } from "./Logo";
import { ThemeSwitch } from "./ThemeSwitch";

export function AppHeader() {
  const { user, logout } = useAuth();
  return (
    <header className="px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Link to={'/'} className="h-10 w-10">
          <AIFormMascot isThinking />
        </Link>
        <span className="text-lg tracking-[0.05rem]">
          {!!user && `👋 Hey, ${user.name}!`}
        </span>
      </div>
      <div aria-label="Header actions">
        <Popover >
          <PopoverTrigger>
            <Menu className="size-5" />
          </PopoverTrigger>
          <PopoverContent className={'w-fit'} align="end">
            <div className="flex gap-2 items-center justify-between flex-1">
              <label htmlFor="theme-switch">Theme</label>
              <ThemeSwitch />
            </div>
            {user && <Button onClick={logout} variant={'ghost'} className={'hover:text-red-500'}>
              <DoorOpen />
              Logout
            </Button>}
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}