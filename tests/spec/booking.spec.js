const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');

const BASE = 'https://restful-booker.herokuapp.com';
const schema = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'schemas', 'booking.schema.json')));
const bookings = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'test-data', 'bookings.json')));

const ajv = new Ajv();
const validate = ajv.compile(schema);

test.describe('Restful Booker API - Booking', () => {
  test('Create booking - happy path', async ({ request }) => {
    const res = await request.post(`${BASE}/booking`, { data: bookings[0] });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('bookingid');
    expect(body).toHaveProperty('booking');
    const valid = validate(body.booking);
    expect(valid, 'booking schema').toBe(true);
  });

  test('Create booking - negative (missing required field)', async ({ request }) => {
    const bad = Object.assign({}, bookings[0]);
    delete bad.firstname;
    const res = await request.post(`${BASE}/booking`, { data: bad });
    expect(res.status() >= 400).toBeTruthy();
  });

  test('Create booking - parameterized data (boundary)', async ({ request }) => {
    for (const data of bookings) {
      const res = await request.post(`${BASE}/booking`, { data });
      expect(res.status()).toBe(200);
      const body = await res.json();
      expect(body).toHaveProperty('booking');
      const ok = validate(body.booking);
      expect(ok).toBe(true);
    }
  });

  test('Get booking by id and invalid id', async ({ request }) => {
    const create = await request.post(`${BASE}/booking`, { data: bookings[0] });
    expect(create.status()).toBe(200);
    const created = await create.json();
    const id = created.bookingid;
    const get = await request.get(`${BASE}/booking/${id}`);
    expect(get.status()).toBe(200);
    const body = await get.json();
    const ok = validate(body);
    expect(ok).toBe(true);

    const getBad = await request.get(`${BASE}/booking/99999999`);
    expect(getBad.status()).toBe(404);
  });
});
