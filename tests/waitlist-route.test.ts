// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/waitlist/route';
const valid = { email: 'person@example.test', company: 'Example', spend: '<$5k', platforms: ['Google Ads'], role: 'Founder' };
function request(body: unknown = valid) {
  return new NextRequest('https://example.test/api/waitlist', { method: 'POST', body: JSON.stringify(body) });
}
beforeEach(() => { vi.stubEnv('GOOGLE_SHEETS_ENDPOINT', 'https://sheets.example.test/save'); });
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
describe('waitlist HTTP boundary', () => {
  it('returns success only after the upstream acknowledges saving; preserves routing and strips injected fields', async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ success: true })); vi.stubGlobal('fetch', fetch);
    const response = await POST(request({ ...valid, type: 'attacker', createdAt: 'fake', unknown: 'private' }));
    expect(response.status).toBe(200); expect(await response.json()).toEqual({ success: true });
    const sent = JSON.parse(fetch.mock.calls[0][1].body);
    expect(sent.type).toBe('assignment'); expect(sent.createdAt).not.toBe('fake'); expect(sent.unknown).toBeUndefined();
    expect(fetch.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
  });
  it.each([400, 403, 429, 500])('never reports success for upstream HTTP %s', async status => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ success: true }, { status })));
    const response = await POST(request()); expect(response.status).toBe(502); expect(await response.json()).toEqual({ success: false });
  });
  it.each([{ success: false }, { success: 'true' }, {}])('rejects upstream business rejection/missing acknowledgement %j', async data => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(data)));
    expect((await POST(request())).status).toBe(502);
  });
  it('rejects upstream HTML, network failure and timeout without leaking payloads or endpoints', async () => {
    const log = vi.spyOn(console, 'log'); const error = vi.spyOn(console, 'error');
    for (const outcome of [new Response('<html>Sign in</html>'), new Error('network'), new DOMException('timeout', 'TimeoutError')]) {
      vi.stubGlobal('fetch', outcome instanceof Error ? vi.fn().mockRejectedValue(outcome) : vi.fn().mockResolvedValue(outcome));
      expect((await POST(request())).status).toBe(502);
    }
    expect(log).not.toHaveBeenCalled(); expect(error).not.toHaveBeenCalled();
  });
  it.each([{}, { ...valid, email: 'broken' }, { ...valid, platforms: [] }, { ...valid, role: 'Other' }])('rejects invalid input without forwarding %j', async input => {
    const fetch = vi.fn(); vi.stubGlobal('fetch', fetch);
    expect((await POST(request(input))).status).toBe(400); expect(fetch).not.toHaveBeenCalled();
  });
  it('rejects malformed JSON without contacting the upstream', async () => {
    const fetch = vi.fn(); vi.stubGlobal('fetch', fetch);
    const req = new NextRequest('https://example.test/api/waitlist', { method: 'POST', body: '{' });
    expect((await POST(req)).status).toBe(400); expect(fetch).not.toHaveBeenCalled();
  });
  it('fails closed if the endpoint is not configured', async () => {
    vi.stubEnv('GOOGLE_SHEETS_ENDPOINT', ''); const fetch = vi.fn(); vi.stubGlobal('fetch', fetch);
    expect((await POST(request())).status).toBe(500); expect(fetch).not.toHaveBeenCalled();
  });
});
