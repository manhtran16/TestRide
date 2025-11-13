import { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Badge, Alert } from 'react-bootstrap';
import { getQuestions, createQuestion, updateQuestion, deleteQuestion } from '../services/api.js';

function QuestionManager() {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [filterLicense, setFilterLicense] = useState('all');
  const [formData, setFormData] = useState({
    licenseType: 'a1',
    question: '',
    answers: [
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false }
    ],
    isCritical: false,
    explanation: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (filterLicense === 'all') {
      setFilteredQuestions(questions);
    } else {
      setFilteredQuestions(questions.filter(q => q.licenseType === filterLicense));
    }
  }, [filterLicense, questions]);

  const loadQuestions = async () => {
    try {
      const [a1Questions, a2Questions] = await Promise.all([
        getQuestions('a1'),
        getQuestions('a2')
      ]);
      const allQuestions = [...a1Questions, ...a2Questions];
      setQuestions(allQuestions);
      setFilteredQuestions(allQuestions);
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (question = null) => {
    if (question) {
      setEditingQuestion(question);
      setFormData({
        licenseType: question.licenseType,
        question: question.question,
        answers: question.answers,
        isCritical: question.isCritical,
        explanation: question.explanation
      });
    } else {
      setEditingQuestion(null);
      setFormData({
        licenseType: 'a1',
        question: '',
        answers: [
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false }
        ],
        isCritical: false,
        explanation: ''
      });
    }
    setError('');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
  };

  const handleAnswerChange = (index, field, value) => {
    const newAnswers = [...formData.answers];
    newAnswers[index] = { ...newAnswers[index], [field]: value };
    setFormData({ ...formData, answers: newAnswers });
  };

  const handleCorrectAnswerChange = (index) => {
    const newAnswers = formData.answers.map((answer, i) => ({
      ...answer,
      isCorrect: i === index
    }));
    setFormData({ ...formData, answers: newAnswers });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.question.trim()) {
      setError('Vui lòng nhập câu hỏi!');
      return;
    }

    const hasEmptyAnswer = formData.answers.some(a => !a.text.trim());
    if (hasEmptyAnswer) {
      setError('Vui lòng điền đầy đủ 4 đáp án!');
      return;
    }

    const hasCorrectAnswer = formData.answers.some(a => a.isCorrect);
    if (!hasCorrectAnswer) {
      setError('Vui lòng chọn đáp án đúng!');
      return;
    }

    try {
      if (editingQuestion) {
        await updateQuestion(editingQuestion.id, formData);
      } else {
        const maxId = questions.length > 0 ? Math.max(...questions.map(q => parseInt(q.id))) : 0;
        await createQuestion({
          id: String(maxId + 1),
          ...formData,
          image: null
        });
      }
      
      await loadQuestions();
      handleCloseModal();
    } catch (err) {
      setError('Có lỗi xảy ra. Vui lòng thử lại!');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa câu hỏi này?')) {
      try {
        await deleteQuestion(id);
        await loadQuestions();
      } catch (error) {
        alert('Có lỗi khi xóa câu hỏi!');
      }
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Đang tải...</div>;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý câu hỏi</h2>
        <Button variant="primary" onClick={() => handleShowModal()}>
          + Thêm câu hỏi mới
        </Button>
      </div>

      <Card className="mb-3">
        <Card.Body>
          <div className="d-flex gap-2 align-items-center">
            <strong>Lọc theo loại bằng:</strong>
            <Button
              variant={filterLicense === 'all' ? 'primary' : 'outline-primary'}
              size="sm"
              onClick={() => setFilterLicense('all')}
            >
              Tất cả ({questions.length})
            </Button>
            <Button
              variant={filterLicense === 'a1' ? 'primary' : 'outline-primary'}
              size="sm"
              onClick={() => setFilterLicense('a1')}
            >
              A1 ({questions.filter(q => q.licenseType === 'a1').length})
            </Button>
            <Button
              variant={filterLicense === 'a2' ? 'primary' : 'outline-primary'}
              size="sm"
              onClick={() => setFilterLicense('a2')}
            >
              A2 ({questions.filter(q => q.licenseType === 'a2').length})
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Table striped hover>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>ID</th>
                <th>Câu hỏi</th>
                <th style={{ width: '80px' }}>Loại bằng</th>
                <th style={{ width: '100px' }}>Điểm liệt</th>
                <th style={{ width: '150px' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuestions.map((question) => (
                <tr key={question.id}>
                  <td>{question.id}</td>
                  <td>{question.question}</td>
                  <td>
                    <Badge bg="info">{question.licenseType.toUpperCase()}</Badge>
                  </td>
                  <td className="text-center">
                    {question.isCritical ? (
                      <Badge bg="danger">Có</Badge>
                    ) : (
                      <Badge bg="secondary">Không</Badge>
                    )}
                  </td>
                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleShowModal(question)}
                    >
                      Sửa
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(question.id)}
                    >
                      Xóa
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingQuestion ? 'Sửa câu hỏi' : 'Thêm câu hỏi mới'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Loại bằng lái</Form.Label>
              <Form.Select
                value={formData.licenseType}
                onChange={(e) => setFormData({ ...formData, licenseType: e.target.value })}
              >
                <option value="a1">A1</option>
                <option value="a2">A2</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Câu hỏi *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Label>Các đáp án *</Form.Label>
            {formData.answers.map((answer, index) => (
              <div key={index} className="mb-2 d-flex gap-2">
                <Form.Check
                  type="radio"
                  name="correctAnswer"
                  checked={answer.isCorrect}
                  onChange={() => handleCorrectAnswerChange(index)}
                />
                <Form.Control
                  type="text"
                  placeholder={`Đáp án ${index + 1}`}
                  value={answer.text}
                  onChange={(e) => handleAnswerChange(index, 'text', e.target.value)}
                  required
                />
              </div>
            ))}
            <Form.Text className="text-muted mb-3 d-block">
              Chọn radio button bên trái đáp án đúng
            </Form.Text>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Câu hỏi điểm liệt"
                checked={formData.isCritical}
                onChange={(e) => setFormData({ ...formData, isCritical: e.target.checked })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Giải thích</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={formData.explanation}
                onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
              />
            </Form.Group>

            <div className="d-flex gap-2 justify-content-end">
              <Button variant="secondary" onClick={handleCloseModal}>
                Hủy
              </Button>
              <Button variant="primary" type="submit">
                {editingQuestion ? 'Cập nhật' : 'Thêm'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default QuestionManager;
