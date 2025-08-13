const chai = require('chai');
const chaiHttp = require('chai-http');
const assert = chai.assert;

const server = require('../server');

chai.use(chaiHttp);

describe('Functional Tests', function() {
  this.timeout(5000);

  it('Convert a valid input such as 10L', function(done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '10L' })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.isObject(res.body);
        assert.strictEqual(res.body.initNum, 10);
        assert.strictEqual(res.body.initUnit, 'L');
        assert.strictEqual(res.body.returnUnit, 'gal');
        assert.approximately(res.body.returnNum, 2.64172, 0.0002);
        done();
      });
  });

  it('Convert an invalid input such as 32g', function(done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '32g' })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.strictEqual(res.body, 'invalid unit');
        done();
      });
  });

  it('Convert an invalid number such as 3/7.2/4kg', function(done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '3/7.2/4kg' })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.strictEqual(res.body, 'invalid number');
        done();
      });
  });

  it('Invalid number AND unit such as 3/7.2/4kilomegagram', function(done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '3/7.2/4kilomegagram' })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.strictEqual(res.body, 'invalid number and unit');
        done();
      });
  });

  it('Convert with no number such as kg', function(done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: 'kg' })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.isObject(res.body);
        assert.strictEqual(res.body.initNum, 1);
        assert.strictEqual(res.body.initUnit, 'kg');
        assert.strictEqual(res.body.returnUnit, 'lbs');
        assert.approximately(res.body.returnNum, 2.20462, 0.0002);
        done();
      });
  });
});
