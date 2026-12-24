import type { ICreateFormInput, ICreateResponseInput, IFormEntity, IFormResponseEntity } from "@/types/form";
import type { IFormSubmissionWithUser } from "@/types/submission";
import type { IHttpClient } from "../lib/http/httpClient";

export class FormService {
  private readonly path = 'form';
  private readonly httpClient;
  constructor(httpClient: IHttpClient) {
    this.httpClient = httpClient;
  }
  async create(data: ICreateFormInput) {
    return await this.httpClient.post<IFormEntity>(`${this.path}/create`, data)
  }
  async getById(id: string) {
    return await this.httpClient.get<IFormEntity>(`${this.path}/${id}`);
  }
  async get({ id, code }: { id?: string, code?: string }) {
    return await this.httpClient.get<IFormEntity>(this.path, {
      params: { id, code }
    });
  }
  async getAll() {
    return await this.httpClient.get<IFormEntity[]>(`${this.path}/all`);
  }
  async submit(data: ICreateResponseInput) {
    return await this.httpClient.post<IFormResponseEntity>(`${this.path}/submit`, data);
  }
  async getSubmissions(data: { id: string, startFrom?: string, limit?: number }) {
    return await this.httpClient.get<{ responses: IFormSubmissionWithUser[], hasMore: boolean }>('/submissions', {
      params: data
    });
  }
}