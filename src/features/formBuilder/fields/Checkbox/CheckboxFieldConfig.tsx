import { Button } from "@/components/ui/Button";
import { CheckboxLabel } from "@/components/ui/CheckboxLabel";
import { Field, FieldLabel, FieldSet } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import type { IBaseConfig } from "@/types/form";
import { PlusCircleIcon, Trash } from "lucide-react";
import { Controller, useFieldArray, type FieldPath } from "react-hook-form";
import z from "zod";
import { useFieldConfig } from "../../hooks/useFieldConfig";

export const checkboxFieldConfigSchema = z.object({
  id: z.string(),
  type: z.literal('CHECKBOX'),
  title: z.string().min(1, 'Title is required'),
  required: z.boolean().default(false).nonoptional(),
  order: z.number(),
  options: z.array(z.object({
    checked: z.boolean().default(false).nonoptional(),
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
export type CheckboxFieldConfigType = z.infer<typeof checkboxFieldConfigSchema>;

interface ICheckboxFieldConfigProps {
  prefix?: string
}


export function CheckboxFieldConfig({ prefix }: ICheckboxFieldConfigProps) {
  const { register, control, getNameWithPrefix, linkWithId } = useFieldConfig<CheckboxFieldConfigType>({ prefix });
  const { fields, append, remove } = useFieldArray<CheckboxFieldConfigType>({
    control,
    name: getNameWithPrefix('options')
  });

  return (
    <FieldSet className="flex flex-col gap-2.5">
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
            onClick={() => append({ checked: false, title: `Option label #${fields.length + 1}` },
              { focusIndex: fields.length })}
          >
            <PlusCircleIcon />
          </Button>
        </div>        {fields.map((field, index) => (
          <div className="flex items-center gap-4" key={field.id}>
            <Input {...register(getNameWithPrefix(`options.${index}.title`))} />
            <Button
              variant={'destructive'}
              onClick={() => remove(index)}><Trash /></Button>
          </div>
        ))}
      </Field>
    </FieldSet>
  )
}