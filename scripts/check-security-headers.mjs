#!/usr/bin/env node
/**
 * Live security header check for theautomators.co
 *
 * Checks the responses that the 13 Dec 2026 security scan looked at:
 *   1. https://theautomators.co (apex) must redirect permanently to
 *      https://www.theautomators.co, keep the path and query string, and carry
 *      HSTS with includeSubDomains, X-Content-Type-Options, X-Frame-Options and a CSP.
 *   2. https://www.theautomators.co must still serve the site with its full header set.
 * For information only, it also prints the CORS header on www and the headers on
 * one short-link redirect (/demo).
 *
 * The apex redirect is NOT configured in this repo. It is a Vercel Project Routing
 * Rule (Vercel dashboard > project > CDN > Routing Rules). See SECURITY_HEADERS.md.
 *
 * Usage:
 *   npm run check:headers              stage 1: apex HSTS needs includeSubDomains
 *   npm run check:headers -- --final   final: apex HSTS max-age must be at least 1 year
 *
 * Needs Node 18 or newer (built-in fetch). Exits with code 1 if a required check fails.
 * CHECK_APEX_ORIGIN and CHECK_WWW_ORIGIN override the two origins (for testing only).
 */

const APEX = process.env.CHECK_APEX_ORIGIN || 'https://theautomators.co';
const WWW = process.env.CHECK_WWW_ORIGIN || 'https://www.theautomators.co';
const CANONICAL = 'https://www.theautomators.co';
const FINAL = process.argv.includes('--final');
const ONE_YEAR = 31536000;
const TIMEOUT_MS = 15000;
const PERMANENT = [301, 308];

if (typeof fetch !== 'function') {
  console.error('This script needs Node 18 or newer (built-in fetch).');
  process.exit(1);
}

const rows = [];

function add(status, target, check, detail) {
  rows.push({ status, target, check, detail: detail ?? '' });
}
function requireCheck(ok, target, check, detail) {
  add(ok ? 'PASS' : 'FAIL', target, check, detail);
}
function info(target, check, detail) {
  add('INFO', target, check, detail);
}

function show(value, max = 90) {
  if (value === null || value === undefined || value === '') return '(missing)';
  return value.length > max ? `${value.slice(0, max)}...` : value;
}

function hstsMaxAge(value) {
  const match = /max-age\s*=\s*"?(\d+)"?/i.exec(value || '');
  return match ? Number(match[1]) : null;
}

function hasDirective(value, name) {
  return (value || '')
    .split(';')
    .some((part) => part.trim().toLowerCase() === name.toLowerCase());
}

// fetch() joins repeated headers with ", ". HSTS values never contain a comma, so a
// comma means the header was sent more than once. Browsers obey only the first one.
function firstHsts(value) {
  return value ? value.split(',')[0].trim() : value;
}

function checkHstsSentOnce(target, raw) {
  requireCheck(!(raw || '').includes(','), target, 'HSTS sent once (browsers obey only the first)', show(raw));
}

// GET without following redirects, so the redirect response itself can be inspected.
async function fetchNoFollow(url) {
  const res = await fetch(url, {
    method: 'GET',
    redirect: 'manual',
    headers: { 'user-agent': 'theautomators-header-check/1.0' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await res.arrayBuffer().catch(() => {});
  return res;
}

async function request(url, target) {
  try {
    return await fetchNoFollow(url);
  } catch (err) {
    requireCheck(false, target, 'request succeeds', String(err?.cause?.code || err?.message || err));
    return null;
  }
}

async function checkApexRoot() {
  const target = 'apex /';
  const res = await request(`${APEX}/`, target);
  if (!res) return;
  const h = res.headers;

  requireCheck(PERMANENT.includes(res.status), target, 'permanent redirect (301 or 308)', `status ${res.status}`);
  requireCheck(h.get('location') === `${CANONICAL}/`, target, `Location is ${CANONICAL}/`, show(h.get('location')));

  const rawHsts = h.get('strict-transport-security');
  const hsts = firstHsts(rawHsts);
  const maxAge = hstsMaxAge(hsts);
  checkHstsSentOnce(target, rawHsts);
  requireCheck(hasDirective(hsts, 'includeSubDomains'), target, 'HSTS has includeSubDomains', show(hsts));
  if (FINAL) {
    requireCheck(maxAge !== null && maxAge >= ONE_YEAR, target, 'HSTS max-age at least 1 year (--final)', show(hsts));
  } else {
    requireCheck(maxAge !== null && maxAge > 0, target, 'HSTS max-age above 0', show(hsts));
  }
  requireCheck(!hasDirective(hsts, 'preload'), target, 'HSTS has no preload (not ready for it)', show(hsts));

  const xcto = h.get('x-content-type-options');
  requireCheck((xcto || '').trim().toLowerCase() === 'nosniff', target, 'X-Content-Type-Options: nosniff', show(xcto));

  const xfo = h.get('x-frame-options');
  requireCheck((xfo || '').trim().toUpperCase() === 'DENY', target, 'X-Frame-Options: DENY', show(xfo));

  const csp = h.get('content-security-policy');
  requireCheck(/frame-ancestors\s+'none'/i.test(csp || ''), target, "CSP with frame-ancestors 'none'", show(csp));
}

async function checkApexPathAndQuery() {
  const path = '/contact?utm_source=headercheck&utm_medium=test';
  const target = 'apex /contact?...';
  const res = await request(`${APEX}${path}`, target);
  if (!res) return;

  requireCheck(PERMANENT.includes(res.status), target, 'permanent redirect (301 or 308)', `status ${res.status}`);
  requireCheck(
    res.headers.get('location') === `${CANONICAL}${path}`,
    target,
    'redirect keeps path and query string',
    show(res.headers.get('location')),
  );
}

async function checkWww() {
  const target = 'www /';
  const res = await request(`${WWW}/`, target);
  if (!res) return;
  const h = res.headers;

  requireCheck(res.status === 200, target, 'serves the page (200)', `status ${res.status}`);

  const rawHsts = h.get('strict-transport-security');
  const hsts = firstHsts(rawHsts);
  const maxAge = hstsMaxAge(hsts);
  checkHstsSentOnce(target, rawHsts);
  requireCheck(
    hasDirective(hsts, 'includeSubDomains') && maxAge !== null && maxAge >= ONE_YEAR,
    target,
    'HSTS at least 1 year with includeSubDomains',
    show(hsts),
  );

  const xcto = h.get('x-content-type-options');
  requireCheck((xcto || '').trim().toLowerCase() === 'nosniff', target, 'X-Content-Type-Options: nosniff', show(xcto));

  const xfo = h.get('x-frame-options');
  requireCheck((xfo || '').trim().toUpperCase() === 'DENY', target, 'X-Frame-Options: DENY', show(xfo));

  const csp = h.get('content-security-policy') || '';
  requireCheck(
    csp.includes('https://chat.theautomators.co') && csp.includes('https://challenges.cloudflare.com'),
    target,
    'site CSP intact (Chatwoot and Turnstile allowed)',
    show(csp, 60),
  );

  requireCheck(Boolean(h.get('referrer-policy')), target, 'Referrer-Policy present', show(h.get('referrer-policy')));
  requireCheck(Boolean(h.get('permissions-policy')), target, 'Permissions-Policy present', show(h.get('permissions-policy')));

  info(target, 'Access-Control-Allow-Origin (accepted, see SECURITY_HEADERS.md)', show(h.get('access-control-allow-origin')));
}

async function checkShortLink() {
  const target = 'www /demo';
  let res;
  try {
    res = await fetchNoFollow(`${WWW}/demo`);
  } catch (err) {
    info(target, 'request', String(err?.cause?.code || err?.message || err));
    return;
  }
  const h = res.headers;
  info(target, 'short-link redirect status', `status ${res.status}`);
  info(target, 'HSTS on short-link redirect', show(h.get('strict-transport-security')));
  info(target, 'X-Content-Type-Options on short-link redirect', show(h.get('x-content-type-options')));
}

function printReport() {
  const targetWidth = Math.max(...rows.map((r) => r.target.length));
  const checkWidth = Math.max(...rows.map((r) => r.check.length));
  console.log(`Security header check (${FINAL ? 'final HSTS stage' : 'stage 1'})`);
  console.log(`apex: ${APEX}   www: ${WWW}\n`);
  for (const r of rows) {
    console.log(`${r.status.padEnd(4)}  ${r.target.padEnd(targetWidth)}  ${r.check.padEnd(checkWidth)}  ${r.detail}`);
  }
  const failed = rows.filter((r) => r.status === 'FAIL').length;
  console.log('');
  console.log(failed === 0 ? 'All required checks passed. INFO lines are for information only.' : `${failed} required check(s) failed.`);
  process.exitCode = failed === 0 ? 0 : 1;
}

await checkApexRoot();
await checkApexPathAndQuery();
await checkWww();
await checkShortLink();
printReport();
