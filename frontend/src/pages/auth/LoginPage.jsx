import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Form, Button, Card } from 'react-bootstrap';
import { isEmail } from '../../utils/validators.js';
import AlertMessage from '../../components/AlertMessage.jsx';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);

  const validate = (values) => {
    const next = {};
    if (!isEmail(values.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!values.password) {
      next.password = 'Password is required.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setNotice(null);

    if (Object.keys(nextErrors).length === 0) {
      setNotice({
        variant: 'info',
        message: 'Form validation passed. Live API login will be connected on Day 02.',
      });
    }
  };

  return (
    <div className="d-flex justify-content-center py-3">
      <Card className="cb-card auth-card p-3 p-sm-4">
        <Card.Body>
          <h1 className="h4 fw-bold mb-1">Log in to ConsultBook</h1>
          <p className="text-muted small mb-4">
            Sign in with your university email and password.
          </p>

          <AlertMessage
            variant={notice?.variant}
            message={notice?.message}
            onClose={() => setNotice(null)}
          />

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3" controlId="login-email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="student@example.test"
                value={form.email}
                onChange={handleChange('email')}
                isInvalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                autoComplete="email"
                required
              />
              <Form.Control.Feedback id="login-email-error" type="invalid">
                {errors.email}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="login-password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange('password')}
                isInvalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
                autoComplete="current-password"
                required
              />
              <Form.Control.Feedback id="login-password-error" type="invalid">
                {errors.password}
              </Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 mb-3">
              Login
            </Button>
          </Form>

          <p className="text-center text-muted small mb-0">
            New student?{' '}
            <Link to="/register" className="fw-semibold text-decoration-none">
              Create a student account
            </Link>
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}
