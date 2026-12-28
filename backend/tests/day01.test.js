const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

const createApp = require('../app');
const { hashPassword, comparePassword } = require('../utils/password');
const { generateToken, verifyToken } = require('../utils/generateToken');
const { createProtect, authorize } = require('../middleware/auth');
const { createAuthController } = require('../controllers/authController');
const { notFound, errorHandler } = require('../middleware/errorHandler');
const validateObjectId = require('../middleware/validateObjectId');
const ApiError = require('../utils/ApiError');

const TEST_SECRET = 'test-jwt-secret-key-for-day01-foundation-12345';

function makeMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

async function requestJson(server, method, path, body = undefined, headers = {}) {
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  return { status: res.status, body: json };
}

test('password utils hash with bcryptjs and verify correctly', async () => {
  const hash = await hashPassword('Passw0rd123');
  assert.match(hash, /^\$2[ab]\$/);
  assert.equal(await comparePassword('Passw0rd123', hash), true);
  assert.equal(await comparePassword('WrongPass', hash), false);
});

test('JWT utils sign and verify payload with role', () => {
  const token = generateToken(
    { _id: '507f1f77bcf86cd799439011', role: 'student' },
    { secret: TEST_SECRET, expiresIn: '1h' }
  );
  const decoded = verifyToken(token, { secret: TEST_SECRET });
  assert.equal(decoded.id, '507f1f77bcf86cd799439011');
  assert.equal(decoded.role, 'student');
});

test('protect rejects missing and invalid tokens with 401', async () => {
  const protect = createProtect(
    () => ({ findById: async () => null }),
    (token) => verifyToken(token, { secret: TEST_SECRET })
  );

  // Missing Authorization header
  const resMissing = makeMockRes();
  let nextCalled = false;
  await protect({ headers: {} }, resMissing, () => {
    nextCalled = true;
  });
  assert.equal(resMissing.statusCode, 401);
  assert.equal(resMissing.body.success, false);
  assert.equal(nextCalled, false);

  // Invalid token
  const resBad = makeMockRes();
  await protect({ headers: { authorization: 'Bearer invalid.token.here' } }, resBad, () => {
    nextCalled = true;
  });
  assert.equal(resBad.statusCode, 401);
  assert.equal(nextCalled, false);
});

test('protect attaches active user and authorize enforces roles', async () => {
  const fakeUser = { _id: '507f1f77bcf86cd799439011', role: 'student', isActive: true };
  const token = generateToken(fakeUser, { secret: TEST_SECRET });
  const protect = createProtect(
    () => ({ findById: async () => fakeUser }),
    (t) => verifyToken(t, { secret: TEST_SECRET })
  );

  const req = { headers: { authorization: `Bearer ${token}` } };
  const res = makeMockRes();
  let passed = false;
  await protect(req, res, () => {
    passed = true;
  });
  assert.equal(passed, true);
  assert.equal(req.user.role, 'student');

  // Wrong role -> 403
  const resForbidden = makeMockRes();
  let adminPassed = false;
  authorize('admin')(req, resForbidden, () => {
    adminPassed = true;
  });
  assert.equal(resForbidden.statusCode, 403);
  assert.equal(adminPassed, false);

  // Correct role -> next()
  const resOk = makeMockRes();
  let studentPassed = false;
  authorize('student', 'admin')(req, resOk, () => {
    studentPassed = true;
  });
  assert.equal(studentPassed, true);
});

test('authController forces student role on register and handles login errors safely', async () => {
  const stored = [];
  const fakeUserModel = {
    hashPassword,
    async create(data) {
      if (stored.some((u) => u.email === data.email)) {
        const err = new Error('dup');
        err.code = 11000;
        throw err;
      }
      const doc = { _id: '507f1f77bcf86cd799439022', ...data, isActive: true };
      stored.push(doc);
      return doc;
    },
    findOne({ email }) {
      const user = stored.find((u) => u.email === email) || null;
      return {
        select: async () => user,
      };
    },
  };

  const controller = createAuthController(
    () => fakeUserModel,
    (u) => generateToken(u, { secret: TEST_SECRET })
  );

  // Register attempting privilege escalation
  const regRes = makeMockRes();
  await controller.register(
    {
      body: {
        fullName: 'Test Student',
        email: 'Test@Example.com',
        password: 'Password123',
        role: 'admin',
      },
    },
    regRes,
    (err) => {
      throw err;
    }
  );
  assert.equal(regRes.statusCode, 201);
  assert.equal(regRes.body.user.role, 'student');
  assert.equal(regRes.body.user.passwordHash, undefined);
  assert.ok(regRes.body.token);

  // Duplicate email -> 409
  const dupRes = makeMockRes();
  await controller.register(
    {
      body: {
        fullName: 'Test Student',
        email: 'test@example.com',
        password: 'Password123',
      },
    },
    dupRes,
    (err) => {
      throw err;
    }
  );
  assert.equal(dupRes.statusCode, 409);

  // Wrong password -> generic 401
  const badLoginRes = makeMockRes();
  await controller.login(
    { body: { email: 'test@example.com', password: 'WrongPassword1' } },
    badLoginRes,
    (err) => {
      throw err;
    }
  );
  assert.equal(badLoginRes.statusCode, 401);
  assert.equal(badLoginRes.body.message, 'Invalid email or password');

  // Disabled account with valid password -> 403
  stored[0].isActive = false;
  const disabledRes = makeMockRes();
  await controller.login(
    { body: { email: 'test@example.com', password: 'Password123' } },
    disabledRes,
    (err) => {
      throw err;
    }
  );
  assert.equal(disabledRes.statusCode, 403);
});

test('errorHandler maps ValidationError, CastError, duplicate 11000, ApiError and hides stack in prod', () => {
  const prev = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  try {
    const r404 = makeMockRes();
    notFound({}, r404);
    assert.equal(r404.statusCode, 404);

    const rVal = makeMockRes();
    errorHandler({ name: 'ValidationError', errors: { email: { message: 'Invalid email' } } }, {}, rVal, () => {});
    assert.equal(rVal.statusCode, 400);
    assert.equal(rVal.body.message, 'Invalid email');

    const rCast = makeMockRes();
    errorHandler({ name: 'CastError', path: '_id' }, {}, rCast, () => {});
    assert.equal(rCast.statusCode, 400);

    const rDup = makeMockRes();
    errorHandler({ code: 11000, keyValue: { email: 'a@b.com' } }, {}, rDup, () => {});
    assert.equal(rDup.statusCode, 409);

    const rApi = makeMockRes();
    errorHandler(new ApiError(500, 'Sensitive detail'), {}, rApi, () => {});
    assert.equal(rApi.statusCode, 500);
    assert.equal(rApi.body.message, 'Internal server error');
    assert.equal(rApi.body.stack, undefined);
  } finally {
    process.env.NODE_ENV = prev;
  }
});

test('validateObjectId rejects invalid IDs and allows valid 24-hex ObjectIds', () => {
  const middleware = validateObjectId('id');
  const badRes = makeMockRes();
  let called = false;
  middleware({ params: { id: 'not-an-id' } }, badRes, () => {
    called = true;
  });
  assert.equal(badRes.statusCode, 400);
  assert.equal(called, false);

  const okRes = makeMockRes();
  middleware({ params: { id: '507f1f77bcf86cd799439011' } }, okRes, () => {
    called = true;
  });
  assert.equal(called, true);
});

test('Express HTTP app serves /api/health, 404 JSON, and validates /api/auth/register', async () => {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    const health = await requestJson(server, 'GET', '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.body.success, true);
    assert.equal(health.body.message, 'API OK');

    const missing = await requestJson(server, 'GET', '/api/does-not-exist');
    assert.equal(missing.status, 404);
    assert.equal(missing.body.success, false);

    const badReg = await requestJson(server, 'POST', '/api/auth/register', {
      fullName: 'A',
      email: 'not-an-email',
      password: 'short',
    });
    assert.equal(badReg.status, 400);
    assert.equal(badReg.body.success, false);
    assert.ok(Array.isArray(badReg.body.errors));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
