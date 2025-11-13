import { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { login } from '../services/api.js';

function Login({ onLogin, onRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(username, password);
      if (user) {
        onLogin(user);
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không đúng!');
      }
    } catch (err) {
      setError('Có lỗi xảy ra. Vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card shadow-lg">
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <div className="mb-3">
              <span style={{ fontSize: '3rem' }}></span>
            </div>
            <h2 style={{ color: '#667eea', fontWeight: 'bold' }}>Đăng nhập</h2>
            <p className="text-muted">Ôn thi bằng lái xe máy A1, A2</p>
          </div>
          
          {error && <Alert variant="danger" className="fade-in">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label style={{ fontWeight: '500' }}>Tên đăng nhập</Form.Label>
              <Form.Control
                type="text"
                placeholder="Nhập tên đăng nhập"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={{ fontSize: '1rem' }}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label style={{ fontWeight: '500' }}>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ fontSize: '1rem' }}
              />
            </Form.Group>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-100 mb-3"
              disabled={loading}
              size="lg"
            >
              {loading ? '⏳ Đang đăng nhập...' : ' Đăng nhập'}
            </Button>

            <Button 
              variant="outline-primary" 
              className="w-100"
              onClick={onRegister}
              size="lg"
            >
               Chưa có tài khoản? Đăng ký
            </Button>
          </Form>

          <div className="mt-4 p-3 text-center" style={{ 
            backgroundColor: '#f8f9fa', 
            borderRadius: '10px',
            fontSize: '0.9rem'
          }}>
            <p className="mb-2" style={{ fontWeight: '600', color: '#667eea' }}>
               Tài khoản demo:
            </p>
            <p className="mb-1"> Admin: <code>admin</code> / <code>admin123</code></p>
            <p className="mb-0"> User: <code>user01</code> / <code>user123</code></p>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Login;
