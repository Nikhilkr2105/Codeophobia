/**
 * Shared TypeScript interfaces matching the FastAPI/Pydantic contracts in `api.md`.
 * TODO: Set up automated Pydantic -> TypeScript codegen in Phase 0/1 to prevent drift.
 */

export type UserRole = 'learner' | 'mentor' | 'admin';

export interface ApiMeta {
  requestId: string;
  timestamp: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiErrorDetail {
  code: 'ERR_001' | 'ERR_002' | 'ERR_003' | 'ERR_004' | 'ERR_005' | 'ERR_006';
  message: string;
  details?: Record<string, unknown>;
}

export interface ApiErrorResponse {
  success: false;
  error: ApiErrorDetail;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
