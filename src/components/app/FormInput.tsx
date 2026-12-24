import { useId, type ComponentPropsWithRef } from "react";
import { Field, FieldError, FieldLabel } from "../ui/Field";
import { Input } from "../ui/Input";

interface IFormInputProps extends ComponentPropsWithRef<'input'> {
  error?: string,
  label: string
}
export function FormInput({ error, ...props }: IFormInputProps) {
  const id = useId();
  return (
    <Field className="pt-4">
      <div className="relative">
        <Input
          className="peer"
          id={id}
          placeholder=" "
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        ></Input>
        <FieldLabel htmlFor={id} className={'absolute left-3 top-2 transition-[top,left,font-size] duration-200 peer-not-placeholder-shown:-top-5 peer-not-placeholder-shown:left-0 peer-not-placeholder-shown:text-xs'}>{props.label}</FieldLabel>
      </div>
      <FieldError className="text-start">{error}</FieldError>
    </Field>
  )
}