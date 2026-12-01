const fs = require('fs');
const path = require('path');
const R = path.resolve(__dirname, '..');
global.window = global;
const D = ['tohop.js', 'nhomnganh.js', 'nganh.js'];
let e = 0;
const bad = (m) => { console.log('ERR ' + m); e++; };
