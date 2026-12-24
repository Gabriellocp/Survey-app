import { usePreferences } from "@/hooks/usePreferences";
import { cn } from "cn";
import { Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { Switch } from "../ui/Switch";

export function ThemeSwitch() {
  const { theme, toggleTheme } = usePreferences();
  const Icon = theme === 'dark' ? Moon : Sun;
  const hasChanged = useRef(false);
  const handleChange = () => {
    hasChanged.current = true;
    toggleTheme();
  }
  return (
    <Switch
      id="theme-switch"
      onCheckedChange={handleChange}
      checked={theme === 'dark'}
      className={'dark:bg-white! flex items-center transition-none overflow-hidden'}
    >
      <Icon className={cn("size-3", hasChanged.current && "animate-in slide-in-from-top-4 duration-500")} />
    </Switch>
  )
}