class ConvertHandler {
  constructor() {
    this.unitMap = {
      gal: { returnUnit: 'L', factor: 3.78541, name: 'gallons', returnName: 'liters' },
      L: { returnUnit: 'gal', factor: 1 / 3.78541, name: 'liters', returnName: 'gallons' },
      mi: { returnUnit: 'km', factor: 1.60934, name: 'miles', returnName: 'kilometers' },
      km: { returnUnit: 'mi', factor: 1 / 1.60934, name: 'kilometers', returnName: 'miles' },
      lbs: { returnUnit: 'kg', factor: 0.453592, name: 'pounds', returnName: 'kilograms' },
      kg: { returnUnit: 'lbs', factor: 1 / 0.453592, name: 'kilograms', returnName: 'pounds' },
    };
  }

  getNum(input) {
    // Split numeric part and unit part
    const match = input.trim().match(/^([^a-zA-Z]*)([a-zA-Z].*)?$/);
    const numStr = (match && match[1] ? match[1] : '').trim();

    if (numStr === '') return 1; // default

    // Reject double fraction
    const slashCount = (numStr.match(/\//g) || []).length;
    if (slashCount > 1) return 'invalid number';

    let value;
    if (slashCount === 1) {
      const [a, b] = numStr.split('/');
      if (a === '' || b === '') return 'invalid number';
      const num = parseFloat(a);
      const den = parseFloat(b);
      if (!isFinite(num) || !isFinite(den)) return 'invalid number';
      value = num / den;
    } else {
      value = parseFloat(numStr);
    }

    if (!isFinite(value)) return 'invalid number';
    return value;
  }

  getUnit(input) {
    const match = input.trim().match(/([a-zA-Z]+)$/);
    if (!match) return 'invalid unit';
    let u = match[1];
    // Normalize to expected forms (L must be uppercase)
    u = u.toLowerCase();
    if (u === 'l') u = 'L';
    const valid = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    return valid.includes(u) ? u : 'invalid unit';
  }

  getReturnUnit(initUnit) {
    const info = this.unitMap[initUnit];
    return info ? info.returnUnit : 'invalid unit';
  }

  spellOutUnit(unit) {
    const info = this.unitMap[unit];
    return info ? info.name : 'invalid unit';
  }

  convert(initNum, initUnit) {
    const info = this.unitMap[initUnit];
    if (!info) return NaN;
    const raw = initNum * info.factor;
    return Number(raw.toFixed(5));
  }

  getString(initNum, initUnit, returnNum, returnUnit) {
    const fromName = this.spellOutUnit(initUnit);
    const toName = this.unitMap[initUnit]?.returnName || 'units';
    return `${initNum} ${fromName} converts to ${returnNum} ${toName}`;
  }
}

module.exports = ConvertHandler;
