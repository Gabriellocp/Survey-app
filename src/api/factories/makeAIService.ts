import { httpClient } from "@/api/lib/http/axiosHttpClient";
import AIService from "../services/AIService";

export function makeAIService() {
  return new AIService(httpClient)
}