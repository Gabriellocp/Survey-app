import { Checkbox } from "@/components/ui/Checkbox";
import { Field, FieldError, FieldLabel, FieldSet } from "@/components/ui/Field";
import type { CheckboxRootProps } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { useId } from "react";
import type { IControlledComponent } from "../../types";
import type { CheckboxFieldConfigType } from "./CheckboxFieldConfig";

type ICheckboxFieldProps = { config: CheckboxFieldConfigType, error?: string } & Omit<CheckboxRootProps, 'value'> & IControlledComponent<string[]>

export function CheckboxField({ config, error, onChange, value, ...props }: ICheckboxFieldProps) {
  const inputId = useId();
  const selectedValues = value ?? [];
  const isControlled = !!onChange;
  const handleCheck = (checked: boolean, option: CheckboxFieldConfigType['options'][number]) => {
    if (checked) {
      onChange!([...selectedValues, option.title]);
    } else {
      onChange!(selectedValues.filter(opt => opt !== option.title));
    }
  }
  return (
    <FieldSet>
      <FieldLabel
        className={cn(config.required && "after:content-['*'] after:text-red-600")}
      >
        {config.title}
      </FieldLabel>
      {config.options.map((option, index) => {
        const id = `${inputId}-${config.id}-${index}`;
        const isChecked = selectedValues.includes(option.title);
        return (
          <Field orientation={"horizontal"} key={option.title}>
            <Checkbox
              id={id}
              {...props}
              checked={isControlled ? isChecked : undefined}
              onCheckedChange={isControlled
                ? (checked) => handleCheck(checked, option)
                : undefined
              }
            >
            </Checkbox>
            <FieldLabel htmlFor={id}>
              {option.title}
            </FieldLabel>

          </Field>
        )
      })}
      <FieldError>{error}</FieldError>
    </FieldSet>
  )
}