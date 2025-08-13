# Metric-Imperial Converter (Node.js + Express)

Ứng dụng full stack tương tự: https://metric-imperial-converter.freecodecamp.rocks/

## Scripts

- `npm install`
- `npm start` (chạy server)
- `npm test` (chạy bộ test mocha; đặt `NODE_ENV=test` trong `.env` để auto test)

## API

- `GET /api/convert?input=10L`
  - Trả về `{ initNum, initUnit, returnNum, returnUnit, string }`
  - Lỗi: `invalid number`, `invalid unit`, `invalid number and unit`

## Cấu trúc

- `server.js` – khởi tạo Express
- `routes/api.js` – định nghĩa route `/api/convert`
- `controllers/convertHandler.js` – xử lý parse/convert/format
- `tests/1_unit-tests.js` – unit tests convertHandler
- `tests/2_functional-tests.js` – functional tests endpoint
- `.env` / `sample.env`

## Ghi chú

- Hỗ trợ đơn vị: `gal` ↔ `L`, `lbs` ↔ `kg`, `mi` ↔ `km`
- Hỗ trợ số: nguyên, thập phân, phân số (có thể chứa thập phân), mặc định 1 nếu không có số
- Từ chối double-fraction (ví dụ `3/2/3`)
