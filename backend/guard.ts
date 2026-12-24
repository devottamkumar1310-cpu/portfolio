import { isIP } from 'node:net';
import type { Request, Response } from 'express';

// Local backstop. On Vercel, use the edge firewall for cross-instance limits.
export function guard(seconds: number) {
  const next = new Map<string, number>();
  return (req: Request, res: Response, validate?: () => boolean) => {
    res.setHeader('Cache-Control','no-store');
    if (req.method !== 'POST') {
      res.setHeader('Allow','POST');
      res.status(405).json({error:'Method not allowed'});
      return false;
    }
    if (req.headers['sec-fetch-site'] === 'cross-site') {
      res.status(403).json({error:'Use the portfolio form.'});
      return false;
    }
    if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
      res.status(415).json({error:'JSON required'});
      return false;
    }
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({error:'Invalid request'});
      return false;
    }
    if (Buffer.byteLength(JSON.stringify(req.body)) > 32768) {
      res.status(413).json({error:'Request too large'});
      return false;
    }
    const forwarded = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const key = process.env.VERCEL && isIP(forwarded) ? forwarded : req.socket.remoteAddress || 'local';
    const now = Date.now();
    if (next.size >= 4096) for (const [id,time] of next) if (time <= now) next.delete(id);
    const wait = (next.get(key) || 0) - now;
    if (wait > 0 || next.size >= 4096) {
      res.setHeader('Retry-After', String(wait > 0 ? Math.ceil(wait/1000) : seconds));
      res.status(429).json({error:'Please wait before trying again.'});
      return false;
    }
    // Only consume a delivery slot once the form passes validation.
    if (validate && !validate()) return false;
    next.set(key,now + seconds*1000);
    return true;
  };
}
