import test from 'node:test';
import assert from 'node:assert/strict';
import { workspaceEntry } from '../src/lib/workspace-entry';

const initial = { ready: true, authenticated: true, listed: false, companyId: '', hasData: false, failed: false };
test('F5 aguarda a lista e os dados antes de decidir pelo cadastro', () => {
  assert.equal(workspaceEntry(initial), 'loading');
  assert.equal(workspaceEntry({ ...initial, listed: true, companyId: 'empresa' }), 'loading');
  assert.equal(workspaceEntry({ ...initial, listed: true, companyId: 'empresa', hasData: true }), 'workspace');
  assert.equal(workspaceEntry({ ...initial, listed: true }), 'onboarding');
});
test('falha de rede nunca é tratada como empresa inexistente', () => {
  assert.equal(workspaceEntry({ ...initial, failed: true }), 'error');
  assert.equal(workspaceEntry({ ...initial, listed: true, companyId: 'empresa', failed: true }), 'error');
  assert.equal(workspaceEntry({ ...initial, authenticated: false }), 'login');
});
