const babel = require('@babel/core');
const path = require('path');

async function run() {
  try {
    const filename = path.join(process.cwd(), 'app', 'index.tsx');
    const cfg = await babel.loadPartialConfigAsync({ filename });
    if (!cfg) {
      console.log('No babel config found');
      return;
    }
    console.log('Babel config for', filename);
    console.dir(cfg.options, { depth: 4 });
  } catch (e) {
    console.error('Error while loading babel config:', e && e.stack ? e.stack : e);
  }
}

run();
