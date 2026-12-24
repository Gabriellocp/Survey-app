import z from "zod";
import type { FieldDefinition } from "../../types";
import { RadioField } from "./RadioField";
import { RadioFieldConfig, radioFieldConfigSchema, type RadioFieldConfigType } from "./RadioFieldConfig";

const radioFieldCustomValidation = (config: RadioFieldConfigType) => {
  return z.string().optional().superRefine((data, ctx) => {
    if (config.required && !data) {
      ctx.addIssue({
        code: 'custom',
        message: 'Option is required'
      })
    }
  })
}

export const radioFieldDefinition: FieldDefinition<typeof radioFieldConfigSchema> = {
  Config: RadioFieldConfig,
  Preview: RadioField,
  defaultValue: { options: [{ title: 'Radio option #1', selected: false }], required: false, title: 'Radio item' },
  schema: radioFieldConfigSchema,
  validationSchema: radioFieldCustomValidation,
  controlled: true
}