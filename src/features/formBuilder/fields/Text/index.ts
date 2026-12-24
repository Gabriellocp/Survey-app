import z from "zod";
import type { FieldDefinition } from "../../types";
import { TextField } from "./TextField";
import { TextFieldConfig, textFieldConfigSchema } from "./TextFieldConfig";

export * from "./TextField";
export * from "./TextFieldConfig";

type FieldType = typeof textFieldConfigSchema;


export const textCustomValidationSchema = (config: z.output<FieldType>) => {
  const { data: parsedConfig, success } = textFieldConfigSchema.safeParse(config)
  if (!success) return z.any();
  return (
    z.string('Invalid value').superRefine((data, ctx) => {
      const length = data?.length ?? 0;

      if (!data && parsedConfig.required) {
        ctx.addIssue({
          code: 'custom',
          message: `Field is required`,
        })
      }
      if (length > (parsedConfig?.max ?? Infinity)) {
        ctx.addIssue({
          origin: 'string',
          maximum: parsedConfig.max!,
          code: 'too_big',
          message: `Should not have more than ${parsedConfig.max} characters`,
        })
      }
      if (length < (parsedConfig?.min ?? 0)) {
        ctx.addIssue({
          origin: 'string',
          minimum: parsedConfig.min!,
          code: 'too_small',
          message: `Must have at least ${parsedConfig.min} characters`,
        })
      }
    })
  )
}

export const textFieldDefinition: FieldDefinition<FieldType> = {
  // label: 'Text',
  Preview: TextField,
  Config: TextFieldConfig,
  schema: textFieldConfigSchema,
  defaultValue: { title: 'Text item', required: false },
  validationSchema: textCustomValidationSchema
}