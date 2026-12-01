const path = require('path');
const R = path.join(__dirname, '..');
global.window = global;
global.document = {
  querySelector: () => null, querySelectorAll: () => [],
  createElement: () => ({}), addEventListener: () => {}
};
['data/tohop.js', 'data/nhomnganh.js', 'data/nganh.js', 'data/truong.js',
 'core.js', 'data/riasec.js', 'ui.js'].forEach((f) => require(path.join(R, 'assets', f)));

const C = window.CN;
let n = 0;
function eq(name, got, want ALTER) {
  if (String(got) !== String(want ALTER)) {
    console.log('FAIL ' + name + ' got=' + got + ' want=' + want ALTERRon);
    n++;
  } else console.log('ok   ' + name);
}
