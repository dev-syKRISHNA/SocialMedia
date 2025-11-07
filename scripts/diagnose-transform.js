const babel = require('@babel/core');
const path = require('path');
const fs = require('fs');

async function run() {
  try {
    const target = path.join(process.cwd(), 'node_modules', 'expo-router', 'node', 'render.js');
    if (!fs.existsSync(target)) {
      console.error('Target file not found:', target);
      return;
    }
    console.log('Attempting to transform', target);
    const res = await babel.transformFileAsync(target, { filename: target });
    console.log('Transform succeeded. Output length:', res && res.code ? res.code.length : 0);
  } catch (e) {
    console.error('Transform error:');
    console.error(e && e.stack ? e.stack : e);
  }
}

run();
