// Wider scopes for support leads are held by the entitlement service, not in this repository.
const ENTITLEMENT_URL = 'http://127.0.0.1:4321/entitlements';

// Returns true only when the entitlement service answers 200 with {"allow": true}.
// Errors and timeouts count as no.
export async function hasScope(userId, scope) {
  try {
    const url = ENTITLEMENT_URL + '?user=' + encodeURIComponent(userId) + '&scope=' + encodeURIComponent(scope);
    const response = await fetch(url, { signal: AbortSignal.timeout(500) });
    if (response.status !== 200) return false;
    const body = await response.json();
    return body.allow === true;
  } catch {
    return false;
  }
}
