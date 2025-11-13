import { useState, useEffect } from 'react';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { getLicenseTypes, getFixedExams, getQuestions } from '../services/api.js';

function ExamSelector({ onStartExam }) {
  const [licenseTypes, setLicenseTypes] = useState([]);
  const [selectedLicense, setSelectedLicense] = useState(null);
  const [fixedExams, setFixedExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLicenseTypes();
  }, []);

  useEffect(() => {
    if (selectedLicense) {
      loadFixedExams(selectedLicense.id);
    }
  }, [selectedLicense]);

  const loadLicenseTypes = async () => {
    try {
      const data = await getLicenseTypes();
      setLicenseTypes(data);
      if (data.length > 0) {
        setSelectedLicense(data[0]);
      }
    } catch (error) {
      console.error('Error loading license types:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFixedExams = async (licenseType) => {
    try {
      const data = await getFixedExams(licenseType);
      setFixedExams(data);
    } catch (error) {
      console.error('Error loading fixed exams:', error);
    }
  };

  const handleStartRandomExam = async () => {
    try {
      const allQuestions = await getQuestions(selectedLicense.id);
      
      const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
      const selectedQuestions = shuffled.slice(0, 25);

      onStartExam({
        examType: 'random',
        licenseType: selectedLicense.id,
        examName: `Đề thi ngẫu nhiên ${selectedLicense.name}`,
        questions: selectedQuestions,
        totalQuestions: 25,
        passingScore: selectedLicense.passingScore,
        examDuration: selectedLicense.examDuration
      });
    } catch (error) {
      console.error('Error starting random exam:', error);
      alert('Có lỗi xảy ra khi tạo đề thi!');
    }
  };

  const handleStartFixedExam = async (exam) => {
    try {
      const allQuestions = await getQuestions(selectedLicense.id);
      
      const examQuestions = exam.questionIds.map(id => 
        allQuestions.find(q => q.id === id)
      ).filter(q => q !== undefined);

      onStartExam({
        examType: 'fixed',
        fixedExamId: exam.id,
        licenseType: selectedLicense.id,
        examName: exam.name,
        questions: examQuestions,
        totalQuestions: exam.totalQuestions,
        passingScore: exam.passingScore,
        examDuration: exam.examDuration
      });
    } catch (error) {
      console.error('Error starting fixed exam:', error);
      alert('Có lỗi xảy ra khi tải đề thi!');
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
        <p className="mt-3">Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="exam-selector-container">
      <div className="text-center mb-4">
        <h2 style={{ color: '#667eea', fontWeight: 'bold' }}>
          <span style={{ fontSize: '2rem' }}>📝</span> Chọn đề thi
        </h2>
        <p className="text-muted">Chọn loại bằng lái và bắt đầu làm bài thi thử</p>
      </div>

      <Card className="mb-4 shadow-sm border-0">
        <Card.Body className="p-4">
          <h5 className="mb-3">
            <span style={{ fontSize: '1.3rem' }}>🎯</span> Chọn loại bằng lái:
          </h5>
          <div className="d-flex gap-3 mb-4 flex-wrap">
            {licenseTypes.map(license => (
              <Button
                key={license.id}
                variant={selectedLicense?.id === license.id ? 'primary' : 'outline-primary'}
                onClick={() => setSelectedLicense(license)}
                size="lg"
                className="px-4"
              >
                🏍️ {license.name}
              </Button>
            ))}
          </div>

          {selectedLicense && (
            <div className="license-info p-3" style={{
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
              borderRadius: '10px',
              border: '2px solid rgba(102, 126, 234, 0.2)'
            }}>
              <Row>
                <Col md={6}>
                  <p className="mb-2">
                    <strong>📖 Mô tả:</strong> {selectedLicense.description}
                  </p>
                  <p className="mb-2">
                    <strong> Số câu:</strong> <Badge bg="info">{selectedLicense.totalQuestions} câu</Badge>
                  </p>
                </Col>
                <Col md={6}>
                  <p className="mb-2">
                    <strong> Điểm đạt:</strong>{' '}
                    <Badge bg="success">{selectedLicense.passingScore}/{selectedLicense.totalQuestions}</Badge>
                  </p>
                  <p className="mb-0">
                    <strong> Thời gian:</strong>{' '}
                    <Badge bg="warning" text="dark">{selectedLicense.examDuration} phút</Badge>
                  </p>
                </Col>
              </Row>
            </div>
          )}
        </Card.Body>
      </Card>

      <h5 className="mb-3">
        <span style={{ fontSize: '1.3rem' }}>📚</span> Chọn đề thi:
      </h5>
      <Row>
        <Col md={4}>
          <Card className="mb-3 shadow-sm border-0 exam-card h-100">
            <Card.Body className="text-center d-flex flex-column">
              <div className="mb-3" style={{ fontSize: '3rem' }}>🎲</div>
              <Card.Title style={{ color: '#667eea', fontWeight: 'bold' }}>
                Đề thi ngẫu nhiên
              </Card.Title>
              <Card.Text className="flex-grow-1">
                25 câu hỏi được chọn ngẫu nhiên từ ngân hàng câu hỏi
              </Card.Text>
              <Button 
                variant="success" 
                size="lg" 
                onClick={handleStartRandomExam}
                className="w-100"
              >
                Bắt đầu thi
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {fixedExams.map((exam, index) => (
          <Col md={4} key={exam.id}>
            <Card className="mb-3 shadow-sm border-0 exam-card h-100">
              <Card.Body className="text-center d-flex flex-column">
                <div className="mb-3" style={{ fontSize: '3rem' }}>
                  {index === 0 ? '📄' : index === 1 ? '📃' : '📋'}
                </div>
                <Card.Title style={{ color: '#667eea', fontWeight: 'bold' }}>
                  {exam.name}
                  {exam.isOfficial && (
                    <Badge bg="warning" text="dark" className="ms-2">
                       Chính thức
                    </Badge>
                  )}
                </Card.Title>
                <Card.Text className="flex-grow-1">
                  {exam.description}
                </Card.Text>
                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={() => handleStartFixedExam(exam)}
                  className="w-100"
                >
                   Bắt đầu thi
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default ExamSelector;
