import React from 'react';
import { Card, Button, Badge, Table, Alert } from 'react-bootstrap';

function Results({ result, onBackToExams }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} phút ${secs} giây`;
  };

  return (
    <div>
      <Card className={`mb-4 border-${result.isPassed ? 'success' : 'danger'}`}>
        <Card.Body className="text-center">
          <h2 className={`text-${result.isPassed ? 'success' : 'danger'}`}>
            {result.isPassed ? ' ĐẠT' : ' KHÔNG ĐẠT'}
          </h2>
          <h4>{result.examName}</h4>
          
          <div className="mt-4 mb-4">
            <div className="row">
              <div className="col-md-3">
                <h3 className="text-success">{result.correctAnswers}</h3>
                <p>Câu đúng</p>
              </div>
              <div className="col-md-3">
                <h3 className="text-danger">{result.wrongAnswers}</h3>
                <p>Câu sai</p>
              </div>
              <div className="col-md-3">
                <h3 className="text-warning">{result.criticalErrors}</h3>
                <p>Điểm liệt</p>
              </div>
              <div className="col-md-3">
                <h3 className="text-info">{formatTime(result.timeSpent)}</h3>
                <p>Thời gian</p>
              </div>
            </div>
          </div>

          <div className="d-flex gap-3 justify-content-center">
            <h4>
              Điểm: <Badge bg={result.isPassed ? 'success' : 'danger'} style={{ fontSize: '1.2rem' }}>
                {result.score}/{result.totalQuestions}
              </Badge>
            </h4>
          </div>

          {result.criticalErrors > 0 && (
            <Alert variant="danger" className="mt-3">
              <strong>Lưu ý:</strong> Bạn đã sai {result.criticalErrors} câu điểm liệt!
            </Alert>
          )}
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Header>
          <h5>Chi tiết bài thi</h5>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>STT</th>
                <th>Câu hỏi</th>
                <th>Câu trả lời của bạn</th>
                <th>Đáp án đúng</th>
                <th style={{ width: '100px' }}>Kết quả</th>
              </tr>
            </thead>
            <tbody>
              {result.answers.map((answer, index) => (
                <React.Fragment key={index}>
                  <tr className={answer.isCorrect ? 'table-success' : 'table-danger'}>
                    <td className="text-center">
                      {index + 1}
                      {answer.isCritical && <Badge bg="danger" className="ms-1"> Điểm liệt</Badge>}
                    </td>
                    <td>{answer.question}</td>
                    <td>{answer.userAnswer || <em className="text-muted">Không trả lời</em>}</td>
                    <td><strong>{answer.correctAnswer}</strong></td>
                    <td className="text-center">
                      {answer.isCorrect ? (
                        <Badge bg="success"> Đúng</Badge>
                      ) : (
                        <Badge bg="danger"> Sai</Badge>
                      )}
                    </td>
                  </tr>
                  {answer.explanation && (
                    <tr className={answer.isCorrect ? 'table-success' : 'table-danger'}>
                      <td colSpan="5" style={{ 
                        backgroundColor: answer.isCorrect ? 'rgba(25, 135, 84, 0.05)' : 'rgba(220, 53, 69, 0.05)',
                        borderTop: 'none',
                        paddingTop: 0
                      }}>
                        <div style={{ 
                          padding: '10px 15px',
                          borderLeft: `3px solid ${answer.isCorrect ? '#198754' : '#dc3545'}`,
                          marginLeft: '10px'
                        }}>
                          <strong> Giải thích:</strong> {answer.explanation}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <div className="text-center mb-4">
        <Button variant="primary" size="lg" onClick={onBackToExams}>
          Thi lại
        </Button>
      </div>
    </div>
  );
}

export default Results;
