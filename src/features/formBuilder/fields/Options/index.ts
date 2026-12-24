import z from "zod";
import type { FieldDefinition } from "../../types";
import { OptionsField } from "./OptionsField";
import { OptionsFieldConfig, optionsFieldConfigSchema, type OptionsFieldConfigType } from "./OptionsFieldConfig";

export const optionsFieldCustomValidation = (config: OptionsFieldConfigType) => {

  return z.array(z.string()).optional().superRefine((data, ctx) => {
    if (config.multiple) {
      if (config.required && !data?.length) {
        ctx.addIssue({
          code: 'custom',
          message: 'At least one option must be selected'
        })
      }
    } else {
      if (config.required && !data) {
        ctx.addIssue({
          code: 'custom',
          message: 'Option is required'
        })
      }
    }
  });
}

export const optionsFieldDefinition: FieldDefinition<typeof optionsFieldConfigSchema> = {
  Config: OptionsFieldConfig,
  Preview: OptionsField,
  defaultValue: { multiple: false, options: [{ selected: true, title: 'Option #1' }], required: false, title: 'Options item' },
  schema: optionsFieldConfigSchema,
  controlled: true,
  validationSchema: optionsFieldCustomValidation
}