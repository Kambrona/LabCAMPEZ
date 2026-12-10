import crypto from 'node:crypto';

const COOKIE_NAME = 'labcampez_admin_session';
const TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

// Simple in-memory rate limiter per IP for brute-force protection
const attempts = new Map();

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

function safeEqual(a, b) {
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}

function getConfig() {
  const adminUser = process.env.ADMIN_USER || '';
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  return { adminUser, adminPassword, secret };
}

function signToken(username, secret) {
  const payload = {
    sub: username,
    exp: Math.floor(Date.now() / 1000) + TTL_SECONDS,
  };
  const b64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(b64).digest('base64url');
  return `${b64}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(b64).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(b64, 'base64url').toString('utf8'));
    if (!parsed?.sub || typeof parsed?.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed.sub;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > -1) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

export default async function handler(req, res) {
  const { adminUser, adminPassword, secret } = getConfig();
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

  if (req.method === 'GET') {
    const cookies = parseCookies(req.headers.cookie);
    const sub = verifyToken(cookies[COOKIE_NAME], secret);
    if (!sub || !adminUser || !safeEqual(sub, adminUser)) {
      return res.status(200).json({ authenticated: false, configured: Boolean(adminUser && adminPassword && secret) });
    }
    return res.status(200).json({ authenticated: true, user: sub });
  }

  if (req.method === 'DELETE') {
    res.setHeader(
      'Set-Cookie',
      `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isProd ? '; Secure' : ''}`
    );
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'POST') {
    if (!adminUser || !adminPassword || secret.length < 16) {
      return res.status(503).json({
        error: 'Autenticación de administrador no configurada en variables de entorno.',
      });
    }

    const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
    const now = Date.now();
    const entry = attempts.get(ip) || { count: 0, resetAt: now + 10 * 60 * 1000 };
    if (now > entry.resetAt) {
      entry.count = 0;
      entry.resetAt = now + 10 * 60 * 1000;
    }
    if (entry.count >= 8) {
      return res.status(429).json({ error: 'Demasiados intentos. Espera 10 minutos.' });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const username = String(body.username || '').trim();
    const password = String(body.password || '');

    if (!username || !password || !safeEqual(username, adminUser) || !safeEqual(password, adminPassword)) {
      entry.count += 1;
      attempts.set(ip, entry);
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }

    attempts.delete(ip);
    const token = signToken(adminUser, secret);
    res.setHeader(
      'Set-Cookie',
      `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${TTL_SECONDS}${isProd ? '; Secure' : ''}`
    );
    return res.status(200).json({ authenticated: true, user: adminUser });
  }

  return res.status(405).json({ error: 'Método no permitido.' });
}
