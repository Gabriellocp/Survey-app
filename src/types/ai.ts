import type { IFormField } from "./form"

export type AIRequestInput = {
  message: string
}

export type AIRequestOutput = {
  message: string,
  data: {
    fields: IFormField[]
  }
}