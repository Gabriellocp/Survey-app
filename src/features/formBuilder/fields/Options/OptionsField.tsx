import { Field, FieldError, FieldLabel } from "@/components/ui/Field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/Select";
import type { SelectRootProps } from "@base-ui/react";
import { cn } from "cn";
import { useId } from "react";
import type { IControlledComponent } from "../../types";
import type { OptionsFieldConfigType } from "./OptionsFieldConfig";

type IOptionsFieldProps = { config: OptionsFieldConfigType, error?: string } & Omit<SelectRootProps<any>, 'value'> & IControlledComponent<string[]>

export function OptionsField({ config, error, onChange, value, ...props }: IOptionsFieldProps) {
  const inputId = useId();
  const isControlled = !!onChange;
  const handleChangeValue = (newValue: string | string[] | null) => {
    const selectedValues = newValue
      ? (Array.isArray(newValue) ? newValue : [newValue])
      : [];
    onChange!(selectedValues);
  }
  const currentValue = isControlled
    ? value ?? (config.multiple ? [] : '')
    : undefined
  return <Field>
    <FieldLabel
      htmlFor={inputId}
      className={cn(config.required && "after:content-['*'] after:text-red-600")}
    >{config.title}</FieldLabel>
    <Select
      {...props}
      id={inputId}
      multiple={config.multiple}
      onValueChange={isControlled ? (value) => handleChangeValue(value) : undefined}
      value={currentValue}
    >
      <SelectTrigger>
        <SelectValue></SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Options</SelectLabel>
          {config.options.map((item) => (
            <SelectItem key={item.title} value={item.title}>
              {item.title}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
    <FieldError>{error}</FieldError>
  </Field>
}