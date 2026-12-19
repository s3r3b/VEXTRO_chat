import test from 'node:test';
import assert from 'node:assert/strict';
import {
  API_SERVICE_NAME,
  EXPECTED_HEALTH_STATUS,
  WORKSPACE_LAYERS,
  isHealthResponse,
  parseHealthResponse,
} from './index';

test('isHealthResponse accepts exact vextro-api health contract', () => {
  assert.equal(
    isHealthResponse({ status: EXPECTED_HEALTH_STATUS, service: API_SERVICE_NAME }),
    true,
  );
});

test('isHealthResponse rejects malformed or mismatched payloads', () => {
  assert.equal(isHealthResponse(null), false);
  assert.equal(isHealthResponse(undefined), false);
  assert.equal(isHealthResponse({ status: 'ok', service: 'other-service' }), false);
  assert.equal(isHealthResponse({ status: 'degraded', service: 'vextro-api' }), false);
});

test('parseHealthResponse returns normalized health response and throws on invalid input', () => {
  const parsed = parseHealthResponse({ status: 'ok', service: 'vextro-api' });
  assert.deepEqual(parsed, { status: 'ok', service: 'vextro-api' });

  assert.throws(() => parseHealthResponse({ status: 'error' }), {
    message: 'Invalid VEXTRO API health response payload',
  });
});

test('WORKSPACE_LAYERS covers all 8 Stage 1 monorepo modules uniquely', () => {
  assert.equal(WORKSPACE_LAYERS.length, 8);
  const paths = new Set(WORKSPACE_LAYERS.map((layer) => layer.path));
  assert.equal(paths.size, 8);
  assert.ok(paths.has('apps/web'));
  assert.ok(paths.has('apps/api'));
  assert.ok(paths.has('crates/vextro-crypto'));
  assert.ok(paths.has('crates/vextro-crypto-wasm'));
  assert.ok(paths.has('packages/ui'));
  assert.ok(paths.has('packages/shared'));
});
