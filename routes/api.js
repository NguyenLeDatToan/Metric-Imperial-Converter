const express = require('express');
const ConvertHandler = require('../controllers/convertHandler');

const router = express.Router();
const handler = new ConvertHandler();

router.get('/convert', (req, res) => {
  const input = (req.query.input || '').toString();
  const num = handler.getNum(input);
  const unit = handler.getUnit(input);

  const numError = num === 'invalid number';
  const unitError = unit === 'invalid unit';

  if (numError && unitError) return res.json('invalid number and unit');
  if (numError) return res.json('invalid number');
  if (unitError) return res.json('invalid unit');

  const returnUnit = handler.getReturnUnit(unit);
  const returnNum = handler.convert(num, unit);
  const string = handler.getString(num, unit, returnNum, returnUnit);

  return res.json({ initNum: num, initUnit: unit, returnNum, returnUnit, string });
});

module.exports = router;
