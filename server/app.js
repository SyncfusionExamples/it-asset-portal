import http from 'node:http';
import { isWarrantyExpiring } from '../shared/warranty.js';

export function createServer(assets) {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const send = (code, body) => {
      res.writeHead(code, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    if (url.pathname === '/api/assets') {
      return send(200, assets);
    }
    if (url.pathname === '/api/dashboard/kpis') {
      return send(200, {
        totalAssets: assets.length,
        activeAssets: assets.filter((a) => a.status === 'Active').length,
        warrantyExpiring: assets.filter((a) => isWarrantyExpiring(a.warrantyEndDate)).length,
      });
    }
    send(404, { error: 'Not found' });
  });
}
