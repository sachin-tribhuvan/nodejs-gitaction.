
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../index');

describe('Node.js Application Tests', () => {

    it('GET / should return status 200', async () => {
        const response = await request(app).get('/');

        assert.equal(response.statusCode, 200);
    });

    it('Homepage should display deployment message', async () => {
        const response = await request(app).get('/');

        assert.equal(response.text, '<h1> working done ,abc </h1>');
    });

    it('GET /health should return healthy status', async () => {
        const response = await request(app).get('/health');

        assert.equal(response.statusCode, 200);
        assert.equal(response.body.status, 'success');
    });

});
