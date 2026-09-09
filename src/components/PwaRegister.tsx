'use client';

import { useEffect } from 'react';
import { SERVICE_WORKER_PATH } from '@/lib/site';

export default function PwaRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    const register = () => {
      navigator.serviceWorker
        .register(SERVICE_WORKER_PATH)
        .catch(() => {
          // Registration is best-effort; failures should never block the page.
        });
    };

    if (document.readyState === 'complete') {
      register();
    } else {
      window.addEventListener('load', register, { once: true });
    }
  }, []);

  return null;
}
