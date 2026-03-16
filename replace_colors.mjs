import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function (file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('./src');
for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');

    // Replace text colors to white/light
    content = content.replace(/text-black/g, 'text-white');
    content = content.replace(/text-zinc-900/g, 'text-white');
    content = content.replace(/text-zinc-800/g, 'text-white');
    content = content.replace(/text-gray-900/g, 'text-white');
    content = content.replace(/text-gray-800/g, 'text-white');
    content = content.replace(/text-saffron-900/g, 'text-white');
    content = content.replace(/text-saffron-800/g, 'text-white');
    content = content.replace(/text-saffron-700/g, 'text-white');
    content = content.replace(/text-muted-foreground/g, 'text-zinc-200');
    // Also change foreground variables explicitly meant for black
    content = content.replace(/text-foreground/g, 'text-white');

    // Replace background colors to dark to ensure contrast
    content = content.replace(/bg-white/g, 'bg-zinc-950');
    content = content.replace(/bg-zinc-50/g, 'bg-zinc-900');
    content = content.replace(/bg-zinc-100/g, 'bg-zinc-800');
    content = content.replace(/bg-saffron-50/g, 'bg-zinc-900');
    content = content.replace(/bg-saffron-100/g, 'bg-zinc-800');
    content = content.replace(/bg-green-50/g, 'bg-zinc-900');

    // Clean up border contrast for dark mode
    content = content.replace(/border-saffron-100/g, 'border-zinc-800');
    content = content.replace(/border-saffron-200/g, 'border-zinc-700');

    fs.writeFileSync(file, content);
}
console.log('Replaced all light mode classes with dark mode/white text alternatives');
