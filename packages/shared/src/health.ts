export const API_SERVICE_NAME = 'vextro-api' as const;
export const EXPECTED_HEALTH_STATUS = 'ok' as const;

export type HealthStatus = typeof EXPECTED_HEALTH_STATUS;

export interface HealthResponse {
  readonly status: HealthStatus;
  readonly service: typeof API_SERVICE_NAME;
}

export function isHealthResponse(value: unknown): value is HealthResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    candidate.status === EXPECTED_HEALTH_STATUS &&
    candidate.service === API_SERVICE_NAME
  );
}

export function parseHealthResponse(value: unknown): HealthResponse {
  if (!isHealthResponse(value)) {
    throw new Error('Invalid VEXTRO API health response payload');
  }

  return {
    status: value.status,
    service: value.service,
  };
}
