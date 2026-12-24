import { Button } from "@/components/ui/Button"
import { CheckboxLabel } from "@/components/ui/CheckboxLabel"
import { Field, FieldLabel } from "@/components/ui/Field"
import { Input } from "@/components/ui/Input"
import type { IBaseConfig } from "@/types/form"
import { PlusCircleIcon, Trash } from "lucide-react"
import { Controller, useFieldArray, type FieldPath } from "react-hook-form"
import z from "zod"
import { useFieldConfig } from "../../hooks/useFieldConfig"


export const radioFieldConfigSchema = z.object({
  id: z.string(),
  type: z.literal('RADIO'),
  title: z.string().min(1, 'Title is required'),
  required: z.boolean().default(false).nonoptional(),
  order: z.number(),
  options: z.array(z.object({
    selected: z.boolean().default(false).nonoptional(),
    title: z.string()
  })).superRefine((data, ctx) => {
    if (data.length === 0) {
      ctx.addIssue({
        message: 'It must have at least one option',
        code: 'custom',
        path: ['']
      })
    }
    if (!data.every(opt => !!opt.title)) {
      ctx.addIssue({
        message: 'All options must have a label',
        code: 'custom',
        path: ['']
      })
    }
  })
});
export type RadioFieldConfigType = z.infer<typeof radioFieldConfigSchema>;


interface IRadioFieldConfigProps {
  prefix?: string
}

export function RadioFieldConfig({ prefix }: IRadioFieldConfigProps) {
  const { register, getNameWithPrefix, control, linkWithId } = useFieldConfig<RadioFieldConfigType>({ prefix });
  const { fields, append, remove } = useFieldArray<RadioFieldConfigType>({
    control,
    name: getNameWithPrefix('options')
  });
  return (
    <div className="flex flex-col gap-2.5">
      <Field>
        <FieldLabel htmlFor={linkWithId('question')}>Question</FieldLabel>
        <Input id={linkWithId('question')} placeholder="Title" {...register(getNameWithPrefix('title'))} />
      </Field>
      <Controller
        control={control}
        name={`${prefix}.required` as FieldPath<Pick<IBaseConfig, 'required'>>}
        render={({ field }) => {
          return <CheckboxLabel
            label="Required"
            checked={field.value ?? false} onCheckedChange={(checked) => {
              field.onChange(checked)
            }}></CheckboxLabel>
        }}
      />
      <Field>
        <div className="flex gap-2 items-center">
          <FieldLabel>
            Options
          </FieldLabel>
          <Button size={'icon-sm'} variant={'outline'}
            onClick={() => append({ selected: false, title: `Option label #${fields.length + 1}` },
              { focusIndex: fields.length })}
          >
            <PlusCircleIcon />
          </Button>
        </div>
        {fields.map((field, index) => (
          <div className="flex items-center gap-4" key={field.id}>
            <Input {...register(getNameWithPrefix(`options.${index}.title`))} />
            <Button
              variant={'destructive'}
              onClick={() => remove(index)}><Trash /></Button>
          </div>
        ))}
      </Field>
    </div>
  )
}