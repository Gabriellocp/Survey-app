import { Button } from "@/components/ui/Button";
import { FieldSet } from "@/components/ui/Field";
import { Progress } from "@/components/ui/Progress";
import type { FieldType } from "@/types/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useMemo } from "react";
import { Controller, useForm, Watch } from "react-hook-form";
import z from "zod";
import { FIELD_DEFINITIONS } from "./definitions";
import type { FieldDefinition, FormBuilderSchemaType } from "./types";

type FormPreviewFieldType = Exclude<FormBuilderSchemaType['fields'][number], { type: 'NO_SELECTION' }> & { id: string };

interface IFormPreviewProps {
  fields: FormPreviewFieldType[],
  onSubmit: (data: any) => void
}

function getFieldDefinition<K extends FieldType>(type: K) {
  const definition = FIELD_DEFINITIONS[type];
  return FIELD_DEFINITIONS[type] as FieldDefinition<
    typeof definition.schema
  >;
}


export function FormPreview({ fields, onSubmit }: IFormPreviewProps) {
  const customSchema = useMemo(() => {
    const shape = fields.reduce((acc, curr) => {
      acc[curr.id!] = FIELD_DEFINITIONS[curr.type].validationSchema(curr)
      return acc;
    }, {} as Record<string, any>);
    return z.object(shape);
  }, [fields])
  const { register, formState: { errors, isSubmitting }, control, handleSubmit } = useForm({
    mode: 'onChange',
    resolver: zodResolver(customSchema)
  });

  const handleSubmitForm = handleSubmit(onSubmit);

  const requiredFieldsIds = fields.filter(x => x.required).map(x => x.id);

  return (
    <form className="px-4 pb-8 pt-2 flex flex-col justify-between flex-1" onSubmit={handleSubmitForm}>
      <FieldSet disabled={isSubmitting}>

        <div className="flex flex-col gap-2">

          {fields.sort((a, b) => a.order - b.order).map(field => {
            const { Preview, controlled } = getFieldDefinition(field.type);
            if (controlled) {
              return <Controller
                key={field.id}
                control={control}
                name={field.id}
                render={({ field: { onChange, value } }) => {
                  return <Preview
                    config={field}
                    key={field.id}
                    error={errors[field.id]?.message}
                    onChange={onChange}
                    value={value}
                  />
                }}
              >

              </Controller>
            }
            return <Preview
              config={field}
              key={field.id}
              error={errors[field.id]?.message}
              {...register(field.id)}
            />
          })}
        </div>
      </FieldSet>

      <div className="flex flex-col gap-4">

        <Watch
          control={control}
          name={requiredFieldsIds}
          render={(values) => {
            const noRequiredFields = values.length === 0;
            const filled = values.filter((el) => {
              const isValid = Array.isArray(el) ? el.length > 0 : Boolean(el);
              return isValid
            }).length;
            const isComplete = noRequiredFields || filled === values.length;
            const percentage = noRequiredFields ? 100 : ((filled / values.length) * 100)
            return <Progress
              value={percentage}
              className={cn(
                isComplete && '**:data-[slot=progress-indicator]:bg-green-600')}
            />
          }}
        >

        </Watch>
        <Button type="submit" loading={isSubmitting}>
          Submit
        </Button>

      </div>
    </form>
  )
}