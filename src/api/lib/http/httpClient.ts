export interface IHttpRequest {
  headers?: Record<string, string>,
  params?: Record<string, any>
}

export interface IHttpClient {
  get<T>(url: string, config?: IHttpRequest): Promise<T>,
  post<T>(url: string, data?: unknown, config?: IHttpRequest): Promise<T>,
  put<T>(url: string, data?: unknown, config?: IHttpRequest): Promise<T>,
  patch<T>(url: string, data?: unknown, config?: IHttpRequest): Promise<T>,
  delete<T>(url: string, config?: IHttpRequest): Promise<T>,
}