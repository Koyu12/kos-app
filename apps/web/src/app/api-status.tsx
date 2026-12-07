'use client';

import { useEffect, useState } from 'react';

// shortcut: URL hardcoded, pindah ke env var saat lesson deploy
const API_URL = 'http://localhost:4000';

export function ApiStatus() {
  const [status, setStatus] = useState('memeriksa...');

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('gagal (cek Console)'));
  }, []);

  return <p>API: {status}</p>;
}