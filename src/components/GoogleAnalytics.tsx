'use client';

import React, { useEffect, useRef, Suspense } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { GA_TRACKING_ID, pageview, event } from '@/src/lib/gtag';

function TrackRouteChangeAndInteractions() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);
  const lastTrackedRef = useRef<{ key: string; ts: number }>({ key: '', ts: 0 });

  // Rastreia mudanças de página e rotas (evita duplicar o primeiro pageview já disparado pelo gtag config)
  useEffect(() => {
    if (!pathname) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    pageview(url, typeof document !== 'undefined' ? document.title : undefined);
  }, [pathname, searchParams]);

  // Rastreamento de alta precisão (pointerdown + click deduplicado + beacon + posicao_pagina)
  useEffect(() => {
    const handleOutboundInteraction = (e: Event) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target || !target.href) return;

      const href = target.href;
      const now = Date.now();
      const dedupKey = `${href}|${target.getAttribute('data-ga-position') || ''}`;
      if (lastTrackedRef.current.key === dedupKey && now - lastTrackedRef.current.ts < 500) {
        return;
      }

      const text = target.innerText?.trim() || target.getAttribute('aria-label') || 'Link';
      const position = target.getAttribute('data-ga-position') || pathname || 'pagina';

      if (href.includes('wa.me') || href.includes('whatsapp.com')) {
        lastTrackedRef.current = { key: dedupKey, ts: now };
        event({
          action: 'click_whatsapp',
          category: 'Lead',
          label: text,
          canal_destino: 'whatsapp',
          posicao_pagina: position,
          link_url: href,
        });
      } else if (href.includes('instagram.com')) {
        lastTrackedRef.current = { key: dedupKey, ts: now };
        event({
          action: 'click_social',
          category: 'Social',
          label: 'Instagram',
          canal_destino: 'instagram',
          posicao_pagina: position,
          link_url: href,
        });
      } else if (href.includes('threads.com') || href.includes('threads.net')) {
        lastTrackedRef.current = { key: dedupKey, ts: now };
        event({
          action: 'click_social',
          category: 'Social',
          label: 'Threads',
          canal_destino: 'threads',
          posicao_pagina: position,
          link_url: href,
        });
      } else if (href.includes('facebook.com')) {
        lastTrackedRef.current = { key: dedupKey, ts: now };
        event({
          action: 'click_social',
          category: 'Social',
          label: 'Facebook',
          canal_destino: 'facebook',
          posicao_pagina: position,
          link_url: href,
        });
      } else if (href.includes('linkedin.com')) {
        lastTrackedRef.current = { key: dedupKey, ts: now };
        event({
          action: 'click_social',
          category: 'Social',
          label: 'LinkedIn',
          canal_destino: 'linkedin',
          posicao_pagina: position,
          link_url: href,
        });
      } else if (href.startsWith('mailto:')) {
        lastTrackedRef.current = { key: dedupKey, ts: now };
        event({
          action: 'click_email',
          category: 'Lead',
          label: href.replace('mailto:', ''),
          canal_destino: 'email',
          posicao_pagina: position,
        });
      }
    };

    document.addEventListener('pointerdown', handleOutboundInteraction, { passive: true });
    document.addEventListener('click', handleOutboundInteraction);
    return () => {
      document.removeEventListener('pointerdown', handleOutboundInteraction);
      document.removeEventListener('click', handleOutboundInteraction);
    };
  }, [pathname]);

  return null;
}

export function GoogleAnalytics() {
  if (!GA_TRACKING_ID) return null;

  return (
    <>
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
      <Suspense fallback={null}>
        <TrackRouteChangeAndInteractions />
      </Suspense>
    </>
  );
}
