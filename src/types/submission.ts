import type { IFormResponseEntity } from "./form";

export type IFormSubmissionWithUser = IFormResponseEntity & { userName: string, userEmail: string }