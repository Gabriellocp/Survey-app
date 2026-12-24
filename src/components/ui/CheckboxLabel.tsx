import type { CheckboxRootProps } from "@base-ui/react";
import { useId } from "react";
import { Checkbox } from "./Checkbox";
import { Field, FieldLabel } from "./Field";

interface ICheckboxLabelProps extends CheckboxRootProps { label: string };
export function CheckboxLabel({ label, ...props }: ICheckboxLabelProps) {
  const id = useId();
  return (
    <Field orientation={"horizontal"}>
      <Checkbox
        {...props}
        id={id}
      >
      </Checkbox>
      <FieldLabel htmlFor={id}>
        {label}
      </FieldLabel>
    </Field>
  )
}