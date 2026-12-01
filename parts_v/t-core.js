const path = require('path');
const D = path.join(__dirname, '..', 'parts');
global.window = global;
global.document = {
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  createElement: function () { return {}; }
};
['core__01.js', 'core__02.js', 'core__03.js', 'core__04.js'].forEach(function (f) {
  require(path.join(D, f));
});
const C = window.CN;
let f = 0;
function eq(name, got, want, tol) {
  const t = tol === undefined ? 1e-6 : tol;
  if (Math.abs(got - want) > t) {
    console.log('FAIL ' + name + ' got=' + got + ' want=' + want);
    f++;
  } else {
    console.log('ok   ' + name);
  }
}
module.exports = { C: C, eq: eq, getF: function () { return f; } };
