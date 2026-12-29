import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Form, Button, Card } from 'react-bootstrap';
import { isEmail, isValidFullName, strongPassword } from '../../utils/validators.js';
import AlertMessage from '../../components/AlertMessage.jsx';

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    studentIndexNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);

  const validate = (values) => {
    const next = {};
    if (!isValidFullName(values.fullName)) {
      next.fullName = 'Full name must be between 2 and 80 characters.';
    }
    if (!isEmail(values.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (values.studentIndexNumber.trim().length > 20) {
      next.studentIndexNumber = 'Index number must be 20 characters or fewer.';
    }
    if (!strongPassword(values.password)) {
      next.password = 'Password must be at least 8 characters and include a letter and a number.';
    }
    if (!values.confirmPassword || values.confirmPassword !== values.password) {
      next.confirmPassword = 'Passwords do not match.';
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
        message: 'Form validation passed. Live API registration will be connected on Day 02.',
      });
    }
  };

  return (
    <div className="d-flex justify-content-center py-3">
      <Card className="cb-card auth-card p-3 p-sm-4">
        <Card.Body>
          <h1 className="h4 fw-bold mb-1">Student Registration</h1>
          <p className="text-muted small mb-4">
            Public registration creates a student account. Lecturer accounts are created by an
            administrator.
          </p>

          <AlertMessage
            variant={notice?.variant}
            message={notice?.message}
            onClose={() => setNotice(null)}
          />

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3" controlId="register-fullName">
              <Form.Label>Full name</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., Nimal Perera"
                value={form.fullName}
                onChange={handleChange('fullName')}
                isInvalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'register-fullName-error' : undefined}
                autoComplete="name"
                required
              />
              <Form.Control.Feedback id="register-fullName-error" type="invalid">
                {errors.fullName}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="register-email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="student@example.test"
                value={form.email}
                onChange={handleChange('email')}
                isInvalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'register-email-error' : undefined}
                autoComplete="email"
                required
              />
              <Form.Control.Feedback id="register-email-error" type="invalid">
                {errors.email}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="register-index">
              <Form.Label>
                Student index number <span className="text-muted small">(optional)</span>
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g., AS2025001"
                value={form.studentIndexNumber}
                onChange={handleChange('studentIndexNumber')}
                isInvalid={Boolean(errors.studentIndexNumber)}
                aria-describedby={errors.studentIndexNumber ? 'register-index-error' : undefined}
              />
              <Form.Control.Feedback id="register-index-error" type="invalid">
                {errors.studentIndexNumber}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="register-password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="At least 8 chars, letter & number"
                value={form.password}
                onChange={handleChange('password')}
                isInvalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'register-password-error' : undefined}
                autoComplete="new-password"
                required
              />
              <Form.Control.Feedback id="register-password-error" type="invalid">
                {errors.password}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="register-confirmPassword">
              <Form.Label>Confirm password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange('confirmPassword')}
                isInvalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword ? 'register-confirmPassword-error' : undefined
                }
                autoComplete="new-password"
                required
              />
              <Form.Control.Feedback id="register-confirmPassword-error" type="invalid">
                {errors.confirmPassword}
              </Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 mb-3">
              Register
            </Button>
          </Form>

          <p className="text-center text-muted small mb-0">
            Already have an account?{' '}
            <Link to="/login" className="fw-semibold text-decoration-none">
              Log in
            </Link>
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}
