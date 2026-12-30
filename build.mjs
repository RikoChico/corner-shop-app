import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const hours = readFileSync('content/hours.txt', 'utf8');
console.log('SHOP_API_KEY configured:', Boolean(process.env.SHOP_API_KEY));
mkdirSync('public', { recursive: true });
writeFileSync('public/index.html', `<!doctype html><title>Corner shop</title><h1>Corner shop</h1><pre>${hours}</pre>`);
