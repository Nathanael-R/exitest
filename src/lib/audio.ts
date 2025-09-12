// Fetch a URL, read it as ArrayBuffer, decode via AudioContext to verify/normalize,
// and return an object URL you can use with <audio>, <video>, or WaveSurfer.loadBlob.
// Note: This still requires the URL to be readable by fetch (same-origin or via our /api/media-proxy).

export async function toObjectUrlViaArrayBuffer(srcUrl: string): Promise<{ objectUrl: string; mime?: string }> {
  const res = await fetch(srcUrl);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  const mime = res.headers.get('content-type') || undefined;
  const ab = await res.arrayBuffer();

  // Decode to validate it’s an audio stream and warm up codecs
  const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
  if (AudioCtx) {
    const ctx = new AudioCtx();
    try {
      // Safari needs a copy of the buffer sometimes
      const buf = ab.slice(0);
      await new Promise<void>((resolve, reject) => {
        ctx.decodeAudioData(buf, () => resolve(), (e: any) => reject(e));
      });
    } finally {
      try { ctx.close(); } catch {}
    }
  }

  const blob = new Blob([ab], { type: mime || 'application/octet-stream' });
  const objectUrl = URL.createObjectURL(blob);
  return { objectUrl, mime };
}
