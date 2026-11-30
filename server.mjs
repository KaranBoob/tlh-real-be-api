#!/usr/bin/env node
// ==============================================================================
// Telehealth Real-Lab Demo Backend API (Artifact Mode: promote)
// ==============================================================================
// Build ครั้งเดียว (dev) -> Promote @sha256 เดิมไป staging & prod โดยเปลี่ยนแค่ ENV จาก ConfigMap

import http from 'node:http';
import os from 'node:os';

const PORT = Number(process.env.PORT) || 8080;
const APP_ENV = process.env.APP_ENV || 'dev';
const APP_VERSION = process.env.APP_VERSION || 'v1.0.1-dev';
const APP_MESSAGE = process.env.APP_MESSAGE || 'Hello from Telehealth BE API (v1.0.1-dev)';

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.url === '/healthz' || req.url === '/readyz') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok', env: APP_ENV, version: APP_VERSION }));
    return;
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    service: 'demo-be-api',
    mode: 'promote (same image digest across dev -> staging -> prod)',
    env: APP_ENV,
    version: APP_VERSION,
    message: APP_MESSAGE,
    pod: os.hostname(),
    timestamp: new Date().toISOString()
  }, null, 2));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[demo-be-api] listening on :${PORT} (env=${APP_ENV}, version=${APP_VERSION})`);
});
