import z from "zod";
import type { FieldDefinition } from "../../types";
import { CheckboxField } from "./CheckboxField";
import { CheckboxFieldConfig, checkboxFieldConfigSchema } from "./CheckboxFieldConfig";

type FieldType = typeof checkboxFieldConfigSchema;

export const checkboxFieldValidationSchema = (config: z.infer<FieldType>) => {
  return z.array(z.string()).optional().superRefine((data, ctx) => {
    if (!data?.length && config.required) {
      ctx.addIssue({
        code: 'custom',
        message: 'Must select at least one option',
      })
    }
  })
}

export const checkboxFieldDefinition: FieldDefinition<FieldType> = {
  // label: 'Checkbox',
  controlled: true,
  schema: checkboxFieldConfigSchema,
  defaultValue: { required: false, title: 'Checkbox item', options: [{ title: 'Option #1', checked: false }] },
  Config: CheckboxFieldConfig,
  Preview: CheckboxField,
  validationSchema: checkboxFieldValidationSchema
}