import React, { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import WaitlistForm from '@/components/sections/waitlist-form';
import { trackAcceptedForm } from '@/lib/analytics';
import { toast } from 'sonner';
const { translate } = vi.hoisted(() => ({ translate: (key: string) => key }));
vi.mock('next-intl', () => ({ useTranslations: () => translate, useLocale: () => 'en' }));
vi.mock('@/lib/analytics', () => ({ trackAcceptedForm: vi.fn() }));
vi.mock('sonner', () => ({ toast: { error: vi.fn() }, Toaster: () => null }));
beforeEach(() => { vi.mocked(trackAcceptedForm).mockClear(); vi.mocked(toast.error).mockClear(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
function fill() {
  const view = render(<StrictMode><WaitlistForm /></StrictMode>);
  const form = view.container.querySelector('form')!;
  for (const [name, value] of Object.entries({ email: 'person@example.test', company: 'Example', spend: '<$5k', role: 'Founder' })) {
    fireEvent.change(form.querySelector(`[name="${name}"]`)!, { target: { value } });
  }
  fireEvent.click(form.querySelector('input[type="checkbox"]')!);
  return { ...view, form };
}
describe('waitlist component', () => {
  it('posts once and emits once after an accepted response despite repeated submit and StrictMode', async () => {
    let resolve!: (r: Response) => void;
    const fetch = vi.fn<typeof globalThis.fetch>(() => new Promise<Response>(done => { resolve = done; })); vi.stubGlobal('fetch', fetch);
    const { form } = fill();
    await act(async () => { fireEvent.submit(form); fireEvent.submit(form); });
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
    expect(trackAcceptedForm).not.toHaveBeenCalled();
    await act(async () => { resolve(Response.json({ success: true })); });
    await waitFor(() => expect(screen.queryByText('successTitle')).not.toBeNull());
    expect(trackAcceptedForm).toHaveBeenCalledExactlyOnceWith('waitlist', 'en');
  });
  it.each(['http', 'rejected', 'html', 'network'])('rejects %s without a conversion and allows a retry', async mode => {
    const fetch = vi.fn();
    if (mode === 'network') fetch.mockRejectedValue(new Error('network'));
    else fetch.mockResolvedValue(mode === 'http' ? Response.json({ success: true }, { status: 500 }) :
      mode === 'rejected' ? Response.json({ success: false }) : new Response('<html>Sign in</html>'));
    vi.stubGlobal('fetch', fetch);
    const { form } = fill(); fireEvent.submit(form);
    await waitFor(() => expect(toast.error).toHaveBeenCalled());
    expect(trackAcceptedForm).not.toHaveBeenCalled(); expect(screen.queryByText('successTitle')).toBeNull();
    fetch.mockResolvedValue(Response.json({ success: true })); fireEvent.submit(form);
    await waitFor(() => expect(trackAcceptedForm).toHaveBeenCalledTimes(1));
  });
  it('does not forward invalid form values', async () => {
    const fetch = vi.fn(); vi.stubGlobal('fetch', fetch);
    const view = render(<WaitlistForm />);
    await act(async () => { fireEvent.submit(view.container.querySelector('form')!); });
    expect(fetch).not.toHaveBeenCalled(); expect(trackAcceptedForm).not.toHaveBeenCalled();
  });
});
