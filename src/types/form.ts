

export interface IBaseConfig {
  id: string,
  type: FieldType,
  title: string,
  required: boolean,
  order: number
}


export type IFormField =
  | (IBaseConfig & { type: "TEXT", min?: number, max?: number })
  | (IBaseConfig & { type: "CHECKBOX", options: { checked: boolean, title: string }[] })
  | (IBaseConfig & { type: "OPTIONS"; options: { selected: boolean, title: string }[], multiple: boolean })
  | (IBaseConfig & { type: "RADIO"; options: { selected: boolean, title: string }[] });

export type ICreateFormInput = Pick<IFormEntity, 'fields'>;

export type IFormEntity = {
  fields: IFormField[]
  id: string,
  createdAt: string,
  updatedAt: string,
  code: string,
  ownerId: string,
  submissionCount: number
}

export type FieldType = 'TEXT' | 'CHECKBOX' | 'OPTIONS' | 'RADIO';

export type IFormResponseEntity = {
  fields: (Pick<IFormField, 'id' | 'required' | 'type' | 'title' | 'order'> & { value: unknown })[],
  userId?: string,
  id: string,
  createdAt: string,
  updatedAt: string,
}

export type ICreateResponseInput = {
  fields: Record<string, any>,
  formCode: string
}