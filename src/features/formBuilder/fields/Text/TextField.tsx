import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { cn } from "cn";
import { useId, useState, type ComponentPropsWithRef } from "react";
import type { TextFieldConfigType } from "./TextFieldConfig";

type ITextFieldProps = { config: TextFieldConfigType } & ComponentPropsWithRef<'input'> & {
  error?: string
};


export function TextField({ config, error, ...props }: ITextFieldProps) {
  const inputId = useId();
  const [counter, setCounter] = useState(0);
  const shouldRenderCounter = config.max || config.min;
  const minMaxChars = (() => {
    if (!config.max) return '';
    return `${counter}/${config.max}`
  })()


  return (
    <Field>
      <FieldLabel
        htmlFor={inputId}
        className={cn(config.required && "after:content-['*'] after:text-red-600")}
      >
        {config.title}
      </FieldLabel>
      <Input
        {...props}
        id={inputId}
        onChange={(e) => {
          if (shouldRenderCounter) {
            setCounter(e.target.value.length);
          }
          props.onChange?.(e)
        }}
        minLength={config.min}
        maxLength={config.max}
      />
      <FieldDescription className="flex items-center">
        <FieldError>{error}</FieldError>
        {shouldRenderCounter && (
          <span className="text-xs flex flex-1 justify-end">
            {minMaxChars}
          </span>
        )}
      </FieldDescription>
    </Field>
  );
}