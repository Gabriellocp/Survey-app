import z, { ZodType } from "zod";

export const optionalNumber = (validation: ZodType<number>) => z.preprocess(
  (val) => (val === '' || val === null || Number.isNaN(val) ? undefined : val),
  validation.optional()
).optional() as z.ZodOptional<z.ZodType<number | undefined, number | undefined>>; 