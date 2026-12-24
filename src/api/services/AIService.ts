import type { AIRequestInput, AIRequestOutput } from "@/types/ai";
import type { IHttpClient } from "../lib/http/httpClient";

class AIService {
  private readonly path = 'ai';
  private readonly httpClient: IHttpClient;
  constructor(client: IHttpClient) {
    this.httpClient = client;
  }

  async send(data: AIRequestInput) {
    return await this.httpClient.post<AIRequestOutput>(`${this.path}/message`, data)
  }
  async listen(data: Blob) {
    const formData = new FormData();
    formData.append('audio', data);
    return await this.httpClient.post<AIRequestOutput>(`${this.path}/audio`, formData)
  }

}

export default AIService;