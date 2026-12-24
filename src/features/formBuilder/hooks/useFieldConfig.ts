import { useCallback, useId } from "react";
import { useFormContext, type FieldPath, type FieldValues } from "react-hook-form";
interface IFieldConfigHookProps {
  prefix?: string
}
export function useFieldConfig<T extends FieldValues>({ prefix }: IFieldConfigHookProps) {
  const formHook = useFormContext<T>();
  const getNameWithPrefix = useCallback(<TName extends FieldPath<T>>(field: TName) => {
    const fieldPrefix = (prefix ? `${prefix}.${String(field)}` : field) as TName;
    return fieldPrefix as TName
  }, [prefix]);
  const id = useId();
  const linkWithId = (suffix: string) => {
    return `config-${id}-${suffix}`
  }
  return {
    ...formHook,
    getNameWithPrefix,
    linkWithId
  }
}