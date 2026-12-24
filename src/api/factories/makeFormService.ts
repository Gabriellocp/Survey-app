import { httpClient } from "../lib/http/axiosHttpClient";
import { FormService } from "../services/FormService";

export function makeFormService() {
  return new FormService(httpClient);
}