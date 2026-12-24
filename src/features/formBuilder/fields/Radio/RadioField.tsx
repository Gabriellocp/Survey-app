import { Field, FieldError, FieldLabel } from "@/components/ui/Field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";
import type { RadioGroupProps } from "@base-ui/react";
import { cn } from "cn";
import { useId } from "react";
import type { IControlledComponent } from "../../types";
import type { RadioFieldConfigType } from "./RadioFieldConfig";

type IRadioFieldProps = { config: RadioFieldConfigType, error?: string } & Omit<RadioGroupProps, 'value'> & IControlledComponent<string>

export function RadioField({ config, error, onChange, value, ...props }: IRadioFieldProps) {
  const inputId = useId();
  const isControlled = !!onChange;
  const handleChange = (value: string) => {
    onChange!(value)
  }
  return <Field>
    <FieldLabel
      className={cn(config.required && "after:content-['*'] after:text-red-600")}
    >{config.title}</FieldLabel>
    <RadioGroup
      {...props}
      onValueChange={isControlled ? handleChange : undefined}
      value={isControlled ? (value ?? '') : undefined}
    >
      {config.options?.map((option) => {
        const radioItemName = `${inputId}-${config.id}-${option.title}`;
        return <Field orientation={'horizontal'} key={option.title}>
          <RadioGroupItem value={option.title} id={radioItemName} />
          <FieldLabel htmlFor={radioItemName}>{option.title}</FieldLabel>
        </Field>

      })}
    </RadioGroup>
    <FieldError>{error}</FieldError>
  </Field>
}