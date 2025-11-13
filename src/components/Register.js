import { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { register, getUsers } from '../services/api.js';

function Register({ onRegister, onBack }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    fullName: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp!');
      return;
    }

    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }

    setLoading(true);

    try {
      const users = await getUsers();
      const existingUser = users.find(u => u.username === formData.username);
      
      if (existingUser) {
        setError('Tên đăng nhập đã tồn tại!');
        setLoading(false);
        return;
      }

      const maxId = users.length > 0 ? Math.max(...users.map(u => parseInt(u.id))) : 0;
      const newId = String(maxId + 1);

      await register({
        id: newId,
        username: formData.username,
        password: formData.password,
        email: formData.email,
        fullName: formData.fullName
      });

      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      onRegister();
    } catch (err) {
      setError('Có lỗi xảy ra. Vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card shadow-lg border-0">
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <div className="mb-3">
              <span style={{ fontSize: '3rem' }}>📝</span>
            </div>
            <h2 style={{ color: '#667eea', fontWeight: 'bold' }}>Đăng ký tài khoản</h2>
            <p className="text-muted">Tạo tài khoản mới để bắt đầu ôn thi</p>
          </div>
          
          {error && (
            <Alert variant="danger" className="d-flex align-items-center">
              <span style={{ fontSize: '1.5rem', marginRight: '10px' }}>⚠️</span>
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label> Tên đăng nhập *</Form.Label>
              <Form.Control
                type="text"
                name="username"
                placeholder="Nhập tên đăng nhập"
                value={formData.username}
                onChange={handleChange}
                required
                size="lg"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label> Họ và tên *</Form.Label>
              <Form.Control
                type="text"
                name="fullName"
                placeholder="Nhập họ và tên"
                value={formData.fullName}
                onChange={handleChange}
                required
                size="lg"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label> Email *</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Nhập email"
                value={formData.email}
                onChange={handleChange}
                required
                size="lg"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Mật khẩu *</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
                value={formData.password}
                onChange={handleChange}
                required
                size="lg"
              />
              <Form.Text className="text-muted">
                 Mật khẩu phải có ít nhất 6 ký tự
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Xác nhận mật khẩu *</Form.Label>
              <Form.Control
                type="password"
                name="confirmPassword"
                placeholder="Nhập lại mật khẩu"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                size="lg"
              />
            </Form.Group>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-100 mb-3"
              disabled={loading}
              size="lg"
            >
              {loading ? '⏳ Đang đăng ký...' : ' Đăng ký'}
            </Button>

            <Button 
              variant="outline-secondary" 
              className="w-100"
              onClick={onBack}
              size="lg"
            >
              ← Quay lại đăng nhập
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Register;
