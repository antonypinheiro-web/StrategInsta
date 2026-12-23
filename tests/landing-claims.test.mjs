import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const landing = read('src/pages/Landing.tsx');
const engine = read('supabase/functions/_shared/pilot-content.ts');

test('landing does not promise what the engine does not deliver', () => {
  assert.doesNotMatch(landing, /legenda completa|projeção de preços|chat rápido|chat de onboarding|5 min/i);
  assert.doesNotMatch(landing, /múltiplos clientes|Agência de Marketing/i);
});

test('landing quantities match the engine output', () => {
  assert.match(engine, /"options":\[EXATAMENTE 3 objetos/);
  assert.match(landing, /3 opções de bio/);
  assert.match(engine, /"ideas":\[EXATAMENTE 3 objetos/);
  assert.match(landing, /3 ideias de oferta/);
  assert.match(engine, /EXATAMENTE 25 combinações/);
  assert.match(landing, /25 ideias/);
});

test('the retired subscription checkout is gone from the repository', () => {
  assert.equal(existsSync(new URL('../supabase/functions/create-checkout-session', import.meta.url)), false);
  assert.doesNotMatch(read('supabase/config.toml'), /create-checkout-session/);
});
