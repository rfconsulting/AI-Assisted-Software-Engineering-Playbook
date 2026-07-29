const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const ignoredDirectories = new Set(['.git', 'node_modules']);
const markdownFiles = [];

function collect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignoredDirectories.has(entry.name)) continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) collect(target);
    else if (entry.name.endsWith('.md')) markdownFiles.push(target);
  }
}

function relative(file) {
  return path.relative(root, file).replaceAll('\\', '/');
}

function localLinkTarget(file, rawTarget) {
  const withoutAnchor = rawTarget.split('#')[0];
  if (!withoutAnchor) return null;
  if (/^(?:https?:|mailto:)/i.test(withoutAnchor)) return null;
  return path.resolve(path.dirname(file), decodeURIComponent(withoutAnchor));
}

collect(root);

const failures = [];
for (const file of markdownFiles) {
  const name = relative(file);
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
  const h1 = lines.filter(line => /^# [^#]/.test(line)).length;
  if (h1 !== 1) failures.push(`${name}: debe contener exactamente un encabezado H1; encontrados ${h1}.`);
  if ((text.match(/^```/gm) || []).length % 2 !== 0) failures.push(`${name}: contiene bloques de código sin cerrar.`);
  lines.forEach((line, index) => {
    if (/[ \t]+$/.test(line)) failures.push(`${name}:${index + 1}: contiene espacios al final.`);
    if (line.includes('\t')) failures.push(`${name}:${index + 1}: contiene tabulaciones.`);
  });
  for (const match of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = localLinkTarget(file, match[1]);
    if (target && !fs.existsSync(target)) failures.push(`${name}: enlace local inexistente: ${match[1]}.`);
  }
}

if (!fs.existsSync(path.join(root, 'README.md'))) failures.push('Falta README.md en la raíz.');
if (!markdownFiles.length) failures.push('No se encontraron documentos Markdown.');

if (failures.length) {
  console.error(`Validación documental fallida (${failures.length}):`);
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`${markdownFiles.length} documentos Markdown validados correctamente.`);
}
