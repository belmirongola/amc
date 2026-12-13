// Gera dist/index.html (documento completo para GitHub Pages) a partir de site/page.html.
// site/page.html é um fragmento: tudo antes de <!--/head--> vai para <head>, o resto para <body>.
import { mkdirSync, readFileSync, writeFileSync, cpSync, existsSync } from 'node:fs';

const src = readFileSync('site/page.html', 'utf8');
const [head, body] = src.split('<!--/head-->');
if (!body) throw new Error('Marcador <!--/head--> em falta em site/page.html');

const html = `<!doctype html>
<html lang="pt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Horários de culto, ministérios, agenda, pedidos de oração e contactos da nossa igreja.">
<meta name="theme-color" content="#faf8f4">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231b5e7a'/%3E%3Cpath d='M16 7v18M10.5 13h11' stroke='white' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E">
${head.trim()}
</head>
<body>
${body.trim()}
</body>
</html>
`;
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
if (existsSync('site/img')) cpSync('site/img', 'dist/img', { recursive: true });
console.log('dist/index.html gerado');
