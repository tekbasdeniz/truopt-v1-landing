import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type TagWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
const tagWindow = window as TagWindow;
beforeEach(() => {
  vi.resetModules(); vi.stubEnv('NODE_ENV', 'production');
  delete tagWindow.gtag; delete tagWindow.dataLayer;
  window.history.replaceState({}, '', '/');
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe('accepted form measurement', () => {
  it('routes the business event to the correct GA4 property without names, email, page URL or revenue', async () => {
    const gtag = vi.fn(); tagWindow.gtag = gtag;
    const { trackAcceptedForm } = await import('@/lib/analytics');
    trackAcceptedForm('waitlist', 'TR');
    expect(gtag).toHaveBeenCalledWith('config', 'G-HS0JE702TV', { send_page_view: false });
    expect(gtag).toHaveBeenCalledWith('event', 'generate_lead', {
      send_to: 'G-HS0JE702TV', form_id: 'waitlist', language: 'tr',
    });
    const events = gtag.mock.calls.filter(c => c[0] === 'event' && c[1] !== 'conversion');
    expect(events).toHaveLength(1);
    expect(Object.keys(events[0][2] as object).sort()).toEqual(['form_id', 'language', 'send_to']);
  });
  it('configures GA4 once and never emits manual form_submit, sign_up or purchase for a form', async () => {
    const gtag = vi.fn(); tagWindow.gtag = gtag;
    const { trackAcceptedForm } = await import('@/lib/analytics');
    trackAcceptedForm('waitlist', 'en'); trackAcceptedForm('waitlist', 'en');
    expect(gtag.mock.calls.filter(c => c[0] === 'config')).toHaveLength(1);
    expect(gtag.mock.calls.some(c => ['form_submit', 'purchase', 'sign_up', 'page_view'].includes(c[1] as string))).toBe(false);
  });
  it('queues commands when the external Google tag has not finished loading', async () => {
    const { trackAcceptedForm } = await import('@/lib/analytics');
    trackAcceptedForm('waitlist', 'en');
    expect(tagWindow.dataLayer?.map(c => Array.from(c as ArrayLike<unknown>)).some(c => c[1] === 'generate_lead')).toBe(true);
  });
  it('does not throw if measurement is blocked', async () => {
    tagWindow.gtag = () => { throw new Error('Blocked'); };
    const { trackAcceptedForm } = await import('@/lib/analytics');
    expect(() => trackAcceptedForm('waitlist', 'en')).not.toThrow();
  });
  it('does not emit new events in development or during server rendering', async () => {
    const gtag = vi.fn(); tagWindow.gtag = gtag;
    const { trackAcceptedForm } = await import('@/lib/analytics');
    vi.stubEnv('NODE_ENV', 'development'); trackAcceptedForm('waitlist', 'en');
    vi.stubEnv('NODE_ENV', 'production'); vi.stubGlobal('window', undefined); trackAcceptedForm('waitlist', 'en');
    expect(gtag).not.toHaveBeenCalled();
  });
  it('does not emit business events from CMS pages', async () => {
    window.history.replaceState({}, '', '/studio/structure');
    const gtag = vi.fn(); tagWindow.gtag = gtag;
    const { trackAcceptedForm } = await import('@/lib/analytics');
    trackAcceptedForm('waitlist', 'en'); expect(gtag).not.toHaveBeenCalled();
  });
  it('rejects preview/localhost hosts even in a production build', async () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', { location: { hostname: 'preview.vercel.app', pathname: '/' }, gtag });
    const { trackAcceptedForm } = await import('@/lib/analytics');
    trackAcceptedForm('waitlist', 'en'); expect(gtag).not.toHaveBeenCalled();
  });
});
