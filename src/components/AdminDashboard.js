import { useState, useEffect } from 'react';
import { Card, Row, Col, Table, Badge } from 'react-bootstrap';
import { getAllExamResults, getUsers, getQuestions } from '../services/api.js';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuestions: 0,
    totalExams: 0,
    passRate: 0
  });
  const [recentResults, setRecentResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [users, questions, examResults] = await Promise.all([
        getUsers(),
        getQuestions('a1'),
        getAllExamResults()
      ]);

      const allQuestions = [...questions, ...(await getQuestions('a2'))];
      const passedExams = examResults.filter(r => r.isPassed).length;
      const passRate = examResults.length > 0 ? ((passedExams / examResults.length) * 100).toFixed(1) : 0;

      setStats({
        totalUsers: users.filter(u => u.role === 'user').length,
        totalQuestions: allQuestions.length,
        totalExams: examResults.length,
        passRate
      });

      setRecentResults(examResults.slice(0, 10));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN');
  };

  if (loading) {
    return <div className="text-center mt-5">Đang tải...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Dashboard Quản trị</h2>

      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center border-primary">
            <Card.Body>
              <h3 className="text-primary">{stats.totalUsers}</h3>
              <p className="text-muted mb-0">Người dùng</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center border-success">
            <Card.Body>
              <h3 className="text-success">{stats.totalQuestions}</h3>
              <p className="text-muted mb-0">Câu hỏi</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center border-info">
            <Card.Body>
              <h3 className="text-info">{stats.totalExams}</h3>
              <p className="text-muted mb-0">Lượt thi</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center border-warning">
            <Card.Body>
              <h3 className="text-warning">{stats.passRate}%</h3>
              <p className="text-muted mb-0">Tỷ lệ đạt</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Header>
          <h5>Kết quả thi gần đây</h5>
        </Card.Header>
        <Card.Body>
          {recentResults.length === 0 ? (
            <p className="text-muted text-center">Chưa có kết quả thi nào.</p>
          ) : (
            <Table striped hover>
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>User ID</th>
                  <th>Tên đề thi</th>
                  <th>Loại bằng</th>
                  <th className="text-center">Điểm</th>
                  <th className="text-center">Kết quả</th>
                </tr>
              </thead>
              <tbody>
                {recentResults.map((result) => (
                  <tr key={result.id}>
                    <td>{formatDate(result.createdAt)}</td>
                    <td>{result.userId}</td>
                    <td>{result.examName}</td>
                    <td>
                      <Badge bg="info">{result.licenseType.toUpperCase()}</Badge>
                    </td>
                    <td className="text-center">
                      <strong>{result.score}/{result.totalQuestions}</strong>
                    </td>
                    <td className="text-center">
                      <Badge bg={result.isPassed ? 'success' : 'danger'}>
                        {result.isPassed ? 'ĐẠT' : 'KHÔNG ĐẠT'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default AdminDashboard;
