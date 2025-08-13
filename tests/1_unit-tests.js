const chai = require('chai');
const assert = chai.assert;

const ConvertHandler = require('../controllers/convertHandler');

suite('Unit Tests', function() {
  const handler = new ConvertHandler();

  test('read a whole number input', function() {
    assert.strictEqual(handler.getNum('32L'), 32);
  });

  test('read a decimal number input', function() {
    assert.strictEqual(handler.getNum('3.2mi'), 3.2);
  });

  test('read a fractional input', function() {
    assert.strictEqual(handler.getNum('3/2kg'), 1.5);
  });

  test('read a fractional input with a decimal', function() {
    assert.approximately(handler.getNum('3.5/7km'), 0.5, 1e-12);
  });

  test('return an error on a double-fraction', function() {
    assert.strictEqual(handler.getNum('3/2/3kg'), 'invalid number');
  });

  test('default to a numerical input of 1 when no number is provided', function() {
    assert.strictEqual(handler.getNum('kg'), 1);
  });

  test('read each valid input unit', function() {
    const cases = ['gal','L','mi','km','lbs','kg','l'];
    const expected = ['gal','L','mi','km','lbs','kg','L'];
    cases.forEach((c, i) => assert.strictEqual(handler.getUnit(`3${c}`), expected[i]));
  });

  test('return an error for an invalid input unit', function() {
    assert.strictEqual(handler.getUnit('32g'), 'invalid unit');
  });

  test('return the correct return unit for each valid input unit', function() {
    const map = { gal: 'L', L: 'gal', mi: 'km', km: 'mi', lbs: 'kg', kg: 'lbs' };
    Object.entries(map).forEach(([k, v]) => assert.strictEqual(handler.getReturnUnit(k), v));
  });

  test('return the spelled-out string unit for each valid input unit', function() {
    const map = { gal: 'gallons', L: 'liters', mi: 'miles', km: 'kilometers', lbs: 'pounds', kg: 'kilograms' };
    Object.entries(map).forEach(([k, v]) => assert.strictEqual(handler.spellOutUnit(k), v));
  });

  test('convert gal to L', function() {
    assert.approximately(handler.convert(1, 'gal'), 3.78541, 0.0001);
  });

  test('convert L to gal', function() {
    assert.approximately(handler.convert(1, 'L'), 0.26417, 0.0001);
  });

  test('convert mi to km', function() {
    assert.approximately(handler.convert(1, 'mi'), 1.60934, 0.0001);
  });

  test('convert km to mi', function() {
    assert.approximately(handler.convert(1, 'km'), 0.62137, 0.0001);
  });

  test('convert lbs to kg', function() {
    assert.approximately(handler.convert(1, 'lbs'), 0.45359, 0.0001);
  });

  test('convert kg to lbs', function() {
    assert.approximately(handler.convert(1, 'kg'), 2.20462, 0.0001);
  });
});
