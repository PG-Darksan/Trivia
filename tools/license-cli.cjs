#!/usr/bin/env node
'use strict';

/**
 * HisatorNotebook ECDSA P-256 License Keygen & Issuer CLI
 *
 * Usage:
 *   node tools/license-cli.cjs keygen
 *   node tools/license-cli.cjs issue --plan pro --sub user@example.com --days 365
 *   node tools/license-cli.cjs issue --plan max --sub vip@example.com --days 365
 *   node tools/license-cli.cjs verify <HNLIC1....>
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const SECRETS_DIR = path.resolve(__dirname, '..', 'secrets');
const PRIVATE_KEY_PATH = path.join(SECRETS_DIR, 'hisator-license-private.pem');
const PUBLIC_JWK_PATH = path.join(SECRETS_DIR, 'hisator-license-public.jwk.json');

function toBase64Url(buf) {
  return Buffer.from(buf)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  return Buffer.from(padded, 'base64');
}

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        out[key] = next;
        i++;
      } else {
        out[key] = true;
      }
    } else {
      out._.push(arg);
    }
  }
  return out;
}

function cmdKeygen(args) {
  if (fs.existsSync(PRIVATE_KEY_PATH) && !args.force) {
    console.error('Private key already exists at:', PRIVATE_KEY_PATH);
    console.error('Pass --force to overwrite.');
    process.exit(1);
  }
  fs.mkdirSync(SECRETS_DIR, { recursive: true });
  const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'prime256v1',
  });
  const privPem = privateKey.export({ type: 'pkcs8', format: 'pem' });
  const pubJwk = publicKey.export({ format: 'jwk' });
  const cleanPubJwk = {
    kty: pubJwk.kty,
    crv: pubJwk.crv,
    x: pubJwk.x,
    y: pubJwk.y,
    ext: true,
    key_ops: ['verify'],
  };

  fs.writeFileSync(PRIVATE_KEY_PATH, privPem, { mode: 0o600 });
  fs.writeFileSync(PUBLIC_JWK_PATH, JSON.stringify(cleanPubJwk, null, 2) + '\n', 'utf8');

  console.log('Generated ECDSA P-256 keypair:');
  console.log('  Private key (DO NOT COMMIT):', PRIVATE_KEY_PATH);
  console.log('  Public JWK:', PUBLIC_JWK_PATH);
  console.log('\nEmbed this PUBLIC_KEY_JWK in dist/license.js:\n');
  console.log(JSON.stringify(cleanPubJwk, null, 2));
}

function cmdIssue(args) {
  const keyPath = args.key ? path.resolve(args.key) : PRIVATE_KEY_PATH;
  if (!fs.existsSync(keyPath)) {
    console.error('Private key not found at:', keyPath);
    console.error('Run `node tools/license-cli.cjs keygen` first.');
    process.exit(1);
  }

  const plan = String(args.plan || 'pro').toLowerCase();
  if (!['free', 'pro', 'max'].includes(plan)) {
    console.error('Invalid --plan. Allowed: free, pro, max');
    process.exit(1);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    ver: 1,
    iss: 'hisator-notebook',
    plan,
    sub: String(args.sub || `member-${plan}@hisator-notebook.com`),
    iat: nowSec,
  };

  if (args.days !== undefined) {
    const days = Number(args.days);
    if (!Number.isFinite(days)) {
      console.error('Invalid --days value');
      process.exit(1);
    }
    payload.exp = nowSec + Math.round(days * 86400);
  } else if (args.exp !== undefined) {
    payload.exp = Number(args.exp);
  }

  const payloadB64 = toBase64Url(Buffer.from(JSON.stringify(payload), 'utf8'));
  const signingInput = Buffer.from('HNLIC1.' + payloadB64, 'utf8');
  const privateKey = crypto.createPrivateKey(fs.readFileSync(keyPath, 'utf8'));
  const sig = crypto.sign('sha256', signingInput, {
    key: privateKey,
    dsaEncoding: 'ieee-p1363',
  });
  const token = `HNLIC1.${payloadB64}.${toBase64Url(sig)}`;
  console.log(token);
}

function cmdVerify(args) {
  const token = args._[1];
  if (!token) {
    console.error('Usage: node tools/license-cli.cjs verify <HNLIC1....>');
    process.exit(1);
  }
  const pubJwk = JSON.parse(fs.readFileSync(PUBLIC_JWK_PATH, 'utf8'));
  const publicKey = crypto.createPublicKey({ key: pubJwk, format: 'jwk' });
  const parts = token.trim().split('.');
  if (parts.length !== 3 || parts[0] !== 'HNLIC1') {
    console.error('Invalid token format');
    process.exit(1);
  }
  const signingInput = Buffer.from(`HNLIC1.${parts[1]}`, 'utf8');
  const sig = fromBase64Url(parts[2]);
  const valid = crypto.verify('sha256', signingInput, { key: publicKey, dsaEncoding: 'ieee-p1363' }, sig);
  const payload = JSON.parse(fromBase64Url(parts[1]).toString('utf8'));
  console.log(JSON.stringify({ valid, payload }, null, 2));
  if (!valid) process.exit(1);
}

const parsed = parseArgs(process.argv.slice(2));
const cmd = parsed._[0];

if (cmd === 'keygen') cmdKeygen(parsed);
else if (cmd === 'issue') cmdIssue(parsed);
else if (cmd === 'verify') cmdVerify(parsed);
else {
  console.log('Usage:');
  console.log('  node tools/license-cli.cjs keygen [--force]');
  console.log('  node tools/license-cli.cjs issue --plan <free|pro|max> [--sub <id>] [--days <n>]');
  console.log('  node tools/license-cli.cjs verify <HNLIC1....>');
}
