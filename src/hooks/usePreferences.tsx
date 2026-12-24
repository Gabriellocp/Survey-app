import { PreferencesContext } from "@/providers/PreferencesProvider";
import { useContext } from "react";

export function usePreferences() {
  return useContext(PreferencesContext)
}