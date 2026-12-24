import type { IBaseConfig, IFormField } from "@/types/form";
import type React from "react";
import type { ComponentType } from "react";
import type { z, ZodType } from "zod";


type BaseFieldDefinition<TSchema extends ZodType<IBaseConfig> = any> = {
  defaultValue: Partial<Omit<z.infer<TSchema>, 'type'>>,
  Config: React.ComponentType<{ prefix?: string }>,
  schema: TSchema,
  validationSchema: (config: any) => ZodType<any>
}


export interface IControlledComponent<T = any> {
  value?: T,
  onChange?: (value: T) => void,
  onBlur?: () => void,
}

type PreviewComponentType<TConfig = any, TProps = {}> = ComponentType<{
  config: TConfig,
  error?: string,
} & TProps>
export type FieldDefinition<TSchema extends ZodType<IBaseConfig> = any> =
  BaseFieldDefinition<TSchema> & ({
    controlled: true,
    Preview: PreviewComponentType<z.output<TSchema>, IControlledComponent>
  }
    | {
      controlled?: false,
      Preview: PreviewComponentType<z.output<TSchema>>
    })

export type FormBuilderSchemaType = {
  fields: (
    | IFormField
    | { type: 'NO_SELECTION', id: string, order: number, title?: string }
  )[]
}