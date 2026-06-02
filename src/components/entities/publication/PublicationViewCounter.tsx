'use client';

import { useEffect, useRef } from 'react';
import axios from 'axios';

interface PublicationViewCounterProps {
  publicationId: string;
}

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return undefined;
  return document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${name}=`))
    ?.split('=')[1];
};

const setCookie = (name: string, value: string, days: number) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
};

const PublicationViewCounter: React.FC<PublicationViewCounterProps> = ({ publicationId }) => {
  const incremented = useRef(false);

  useEffect(() => {
    if (incremented.current) {
      return;
    }

    const cookieName = `viewed-${publicationId}`;
    if (getCookie(cookieName)) {
      return;
    }

    incremented.current = true;

    axios
      .post('/api/publication/views', { id: publicationId })
      .then((response) => {
        if (response.status === 200) {
          setCookie(cookieName, 'true', 30);
        }
      })
      .catch(() => {
        // Silently ignore view count failures.
      });
  }, [publicationId]);

  return null;
};

export default PublicationViewCounter;
