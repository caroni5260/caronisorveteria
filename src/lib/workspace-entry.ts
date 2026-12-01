export function workspaceEntry(input: { ready: boolean; authenticated: boolean; listed: boolean; companyId: string; hasData: boolean; failed: boolean }) {
  if (!input.ready) return 'loading';
  if (!input.authenticated) return 'login';
  if (input.hasData) return 'workspace';
  if (input.failed) return 'error';
  if (!input.listed || input.companyId) return 'loading';
  return 'onboarding';
}
