import { CheckboxLabel } from "@/components/ui/CheckboxLabel";
import { Field, FieldLabel, FieldSet } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { optionalNumber } from "@/lib/zod";
import { Controller } from 'react-hook-form';
import z from 'zod';
import { useFieldConfig } from "../../hooks/useFieldConfig";
export const textFieldConfigSchema = z.object({
  id: z.string(),
  type: z.literal('TEXT'),
  title: z.string().min(1, 'Title is required'),
  required: z.boolean().default(false).nonoptional(),
  min: optionalNumber(z.coerce.number().min(0, 'Min value is 0')),
  max: optionalNumber(z.coerce.number().min(0, 'Min value is 0')),
  order: z.number()
})

export type TextFieldConfigType = z.infer<typeof textFieldConfigSchema>

interface ITextFieldConfigProps {
  prefix?: string
}

export function TextFieldConfig({ prefix }: ITextFieldConfigProps) {
  const { register, control, getNameWithPrefix, setValue, linkWithId } = useFieldConfig<TextFieldConfigType>({ prefix })

  return (
    <FieldSet>
      <Field>
        <FieldLabel htmlFor={linkWithId("question")}>Question</FieldLabel>
        <Input id={linkWithId("question")} placeholder="Title" {...register(getNameWithPrefix('title'))} />
      </Field>
      <Controller
        control={control}
        name={getNameWithPrefix('required')}
        render={({ field }) => {
          return <CheckboxLabel
            label="Required"
            checked={field.value ?? false} onCheckedChange={(checked) => {
              field.onChange(checked);
            }}></CheckboxLabel>
        }}
      />
      <div className="flex flex-row gap-2">
        <Field>
          <FieldLabel htmlFor={linkWithId('min')}>Min</FieldLabel>
          <Input id={linkWithId('min')} type="number" min={0} placeholder="Min" {...register(getNameWithPrefix('min'), {
            onChange: (e) => {
              if (e.target.value !== undefined) setValue(getNameWithPrefix('required'), true)
            }
          })} />
        </Field>
        <Field>
          <FieldLabel htmlFor={linkWithId('max')}>Max</FieldLabel>
          <Input id={linkWithId('max')} type="number" min={0} placeholder="Max" {...register(getNameWithPrefix('max'))} />
        </Field>
      </div>
    </FieldSet>
  )
}