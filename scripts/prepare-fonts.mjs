import {copyFileSync} from 'node:fs';

const source = new URL('../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2', import.meta.url);
const destination = new URL('../public/fonts/Geist.woff2', import.meta.url);
copyFileSync(source, destination);
