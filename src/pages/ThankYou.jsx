import React, { useEffect } from 'react';
import { getUser, shouldFireSchedule, trackEvent } from '../lib/tracking';

const inFrame = typeof window !== 'undefined' && window.top !== window.self;

// The same "how it works" video as /how-it-works
const VIDEO_ID = 'p1a7xtt5ze';
const ACCEPT_IMG = '/images/accept-calendar-invite.webp';
const IMG_W = 1422;
const IMG_H = 958;
const SERIF_FONT = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@1,8..60,600;1,8..60,700&display=swap';

const css = `
.ty-root{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
.ty-serif{font-family:'Source Serif 4',Georgia,'Times New Roman',serif;font-style:italic}
.ty-green{color:#3cc13b}
wistia-player[media-id='${VIDEO_ID}']:not(:defined){background:center / contain no-repeat url('https://fast.wistia.com/embed/medias/${VIDEO_ID}/swatch');display:block;filter:blur(5px);padding-top:56.25%}
`;

export default function ThankYou() {
  useEffect(() => {
    // If GHL opened this inside the calendar iframe, jump straight to full page
    if (inFrame) {
      try {
        window.top.location.replace(window.location.href);
      } catch {
        /* ignore */
      }
      return;
    }
    window.scrollTo(0, 0);

    // Meta: booking confirmed (once per booking, even if the page is refreshed)
    if (shouldFireSchedule()) {
      const user = getUser() || {};
      trackEvent('Schedule', { user, custom: { content_name: 'Strategy Call' } });
    }

    // Italic serif accent font + the Wistia player
    const add = (tag, attrs) => {
      const key = attrs.href || attrs.src;
      if (document.querySelector(`[href="${key}"],[src="${key}"]`)) return;
      const el = document.createElement(tag);
      Object.assign(el, attrs);
      (tag === 'link' ? document.head : document.body).appendChild(el);
    };
    add('link', { rel: 'stylesheet', href: SERIF_FONT });
    add('script', { src: 'https://fast.wistia.com/player.js', async: true });
    add('script', { src: `https://fast.wistia.com/embed/${VIDEO_ID}.js`, async: true, type: 'module' });
  }, []);

  // Don't render anything inside the iframe; the full page is about to load
  if (inFrame) return null;

  return (
    <div className="ty-root min-h-screen bg-white px-4 pb-16 pt-8 text-[#0b0b0b] antialiased sm:pt-10">
      <style>{css}</style>

      <main className="mx-auto w-full max-w-[920px] text-center">
        <p className="ty-serif text-xl sm:text-[28px]">
          Your Strategy Call Has Been <span className="ty-green">Scheduled</span>!
        </p>

        <h1 className="mx-auto mt-3 max-w-[860px] text-[26px] font-semibold leading-[1.25] tracking-[-0.01em] sm:text-[40px]">
          Step #1: Watch This Quick Video To See How We Book{' '}
          <span className="ty-serif ty-green">15 Qualified Appointments</span> In{' '}
          <span className="ty-serif">30 Days.</span>
        </h1>

        <div className="mx-auto mt-7 w-full overflow-hidden bg-black shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] sm:mt-9">
          <wistia-player media-id={VIDEO_ID} aspect="1.7777777777777777" />
        </div>

        <div className="mx-auto mt-10 max-w-[860px] text-left">
          <p className="text-[15px] leading-relaxed sm:text-[17px]">
            <span className="ty-serif font-bold">Step #2 (Important):</span> Go to your email, open the invite from{' '}
            <span className="font-semibold">Prime Media</span> that says "Invitation from an unknown sender", and tap the{' '}
            <span className="font-semibold">"Add to calendar"</span> button. If you don't, the call won't show up on your
            calendar.
          </p>
          <p className="mt-2 text-sm text-black/55">Not in your inbox? Check Promotions or Spam.</p>

          <img
            src={ACCEPT_IMG}
            alt='The calendar invite email with the "Add to calendar" button circled'
            width={IMG_W}
            height={IMG_H}
            loading="lazy"
            decoding="async"
            className="mt-5 w-full rounded-xl border border-black/10"
          />
        </div>
      </main>
    </div>
  );
}
