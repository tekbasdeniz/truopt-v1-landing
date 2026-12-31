import React, { StrictMode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { NextRequest } from 'next/server';
import WaitlistForm from '@/components/sections/waitlist-form';
import { toast } from 'sonner';
import { POST } from '@/app/api/waitlist/route';
const { translate } = vi.hoisted(() => ({ translate: (key: string) => key }));
vi.mock('next-intl', () => ({ useTranslations: () => translate, useLocale: () => 'en' }));
vi.mock('sonner', () => ({ toast: { error: vi.fn() }, Toaster: () => null }));

afterEach(() => { cleanup(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
it('connects the real form, real route and real GA4 helper; only the accepted save emits one business event', async () => {
  vi.stubEnv('NODE_ENV', 'production');
  vi.stubEnv('GOOGLE_SHEETS_ENDPOINT', 'https://sheets.example.test/save');
  let accepted = false;
  let upstreamCalls = 0;
  const gtag = vi.fn();
  Object.assign(window, { gtag });
  const fetch = vi.fn<typeof globalThis.fetch>(async (input, init) => {
    if (input === '/api/waitlist') {
      const request = new NextRequest('https://example.test/api/waitlist', { method: 'POST', body: init?.body });
      return POST(request);
    }
    if (input === 'https://sheets.example.test/save') {
      upstreamCalls++;
      return Response.json({ success: accepted });
    }
    throw new Error('Unexpected network request');
  });
  vi.stubGlobal('fetch', fetch);
  const view = render(<StrictMode><WaitlistForm /></StrictMode>);
  const form = view.container.querySelector('form')!;
  for (const [name, value] of Object.entries({ email: 'person@example.test', company: 'Example', spend: '<$5k', role: 'Founder' })) {
    fireEvent.change(form.querySelector(`[name="${name}"]`)!, { target: { value } });
  }
  fireEvent.click(form.querySelector('input[type="checkbox"]')!);
  fireEvent.submit(form);
  await waitFor(() => expect(toast.error).toHaveBeenCalled());
  expect(gtag).not.toHaveBeenCalled();
  accepted = true;
  await act(async () => { fireEvent.submit(form); fireEvent.submit(form); });
  await waitFor(() => expect(gtag.mock.calls.filter(c => c[0] === 'event' && c[1] === 'generate_lead')).toHaveLength(1));
  expect(upstreamCalls).toBe(2); // one rejected attempt, then one accepted attempt
  expect(gtag.mock.calls.filter(c => c[0] === 'event' && c[1] === 'conversion')).toHaveLength(1);
  const commands = JSON.stringify(gtag.mock.calls);
  expect(commands).not.toContain('person@example.test');
  expect(commands).not.toContain('Example Person');
  expect(gtag.mock.calls.find(c => c[1] === 'generate_lead')?.[2]).toEqual({
    send_to: 'G-HS0JE702TV', form_id: 'waitlist', language: 'en',
  });
});
