import type { FieldType } from "@/types/form";
import z from "zod";
import { checkboxFieldDefinition } from "./fields/Checkbox";
import { optionsFieldDefinition } from "./fields/Options";
import { radioFieldDefinition } from "./fields/Radio";
import { textFieldDefinition } from "./fields/Text";
import type { FieldDefinition, FormBuilderSchemaType } from "./types";

export const FIELD_DEFINITIONS = {
  TEXT: textFieldDefinition,
  RADIO: radioFieldDefinition,
  CHECKBOX: checkboxFieldDefinition,
  OPTIONS: optionsFieldDefinition,
  NO_SELECTION: null
} as const satisfies Record<FieldType, FieldDefinition> & Record<'NO_SELECTION', null>

const noSelectionSchema = z.object({
  title: z.string().optional(),
  type: z.literal('NO_SELECTION'),
  id: z.string(),
  order: z.number()
});


export const formBuilderSchema = z.object({
  fields: z.array(z.discriminatedUnion('type', [
    FIELD_DEFINITIONS.TEXT.schema,
    FIELD_DEFINITIONS.CHECKBOX.schema,
    FIELD_DEFINITIONS.OPTIONS.schema,
    FIELD_DEFINITIONS.RADIO.schema,
    noSelectionSchema
  ])).superRefine((data, ctx) => {
    data.forEach((item, index) => {
      if (item.type !== 'NO_SELECTION') return;

      ctx.addIssue({
        message: 'Select a component',
        code: 'custom',
        path: [index, 'type']
      })
    });
  })
}) satisfies z.ZodType<FormBuilderSchemaType>;

