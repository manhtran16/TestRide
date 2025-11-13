import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Alert } from 'react-bootstrap';
import { getUserExamResults } from '../services/api.js';

function History({ userId }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState(null);

  useEffect(() => {
    loadHistory();
  }, [userId]);

  const loadHistory = async () => {
    try {
      const data = await getUserExamResults(userId);
      setHistory(data);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN');
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
        <p className="mt-3">Đang tải lịch sử...</p>
      </div>
    );
  }

  if (selectedResult) {
    return (
      <div className="history-detail">
        <Button 
          variant="secondary" 
          className="mb-4" 
          onClick={() => setSelectedResult(null)}
          size="lg"
        >
          ← Quay lại danh sách
        </Button>

        <Card className={`mb-4 border-0 shadow-lg border-${selectedResult.isPassed ? 'success' : 'danger'}`}>
          <Card.Header style={{
            background: selectedResult.isPassed 
              ? 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
              : 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            color: 'white',
            padding: '1.5rem'
          }}>
            <h4 className="mb-2">
              {selectedResult.isPassed ? '✅' : '❌'} {selectedResult.examName}
            </h4>
            <p className="mb-0">⏰ {formatDate(selectedResult.createdAt)}</p>
          </Card.Header>
          <Card.Body className="p-4">
            <div className="row mb-4 text-center">
              <div className="col-md-2">
                <div className="stat-box p-3" style={{
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  borderRadius: '10px'
                }}>
                  <strong>Kết quả</strong><br />
                  <Badge bg={selectedResult.isPassed ? 'success' : 'danger'} style={{ fontSize: '1.1rem' }} className="mt-2">
                    {selectedResult.isPassed ? '✅ ĐẠT' : '❌ KHÔNG ĐẠT'}
                  </Badge>
                </div>
              </div>
              <div className="col-md-2">
                <div className="stat-box p-3" style={{
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  borderRadius: '10px'
                }}>
                  <strong>📊 Điểm</strong><br />
                  <h4 className="mb-0 mt-2">{selectedResult.score}/{selectedResult.totalQuestions}</h4>
                </div>
              </div>
              <div className="col-md-2">
                <div className="stat-box p-3" style={{
                  background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1) 0%, rgba(56, 239, 125, 0.1) 100%)',
                  borderRadius: '10px'
                }}>
                  <strong>✅ Câu đúng</strong><br />
                  <h4 className="mb-0 mt-2 text-success">{selectedResult.correctAnswers}</h4>
                </div>
              </div>
              <div className="col-md-2">
                <div className="stat-box p-3" style={{
                  background: 'linear-gradient(135deg, rgba(250, 112, 154, 0.1) 0%, rgba(254, 225, 64, 0.1) 100%)',
                  borderRadius: '10px'
                }}>
                  <strong>❌ Câu sai</strong><br />
                  <h4 className="mb-0 mt-2 text-danger">{selectedResult.wrongAnswers}</h4>
                </div>
              </div>
              <div className="col-md-2">
                <div className="stat-box p-3" style={{
                  background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.1) 0%, rgba(245, 87, 108, 0.1) 100%)',
                  borderRadius: '10px'
                }}>
                  <strong>⚠️ Điểm liệt</strong><br />
                  <h4 className="mb-0 mt-2 text-warning">{selectedResult.criticalErrors}</h4>
                </div>
              </div>
              <div className="col-md-2">
                <div className="stat-box p-3" style={{
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  borderRadius: '10px'
                }}>
                  <strong>⏱️ Thời gian</strong><br />
                  <h4 className="mb-0 mt-2">{formatTime(selectedResult.timeSpent)}</h4>
                </div>
              </div>
            </div>

            {selectedResult.answers && selectedResult.answers.length > 0 ? (
              <>
                <hr />
                <h5 className="mb-3">
                  <span style={{ fontSize: '1.3rem' }}>📋</span> Chi tiết câu trả lời:
                </h5>
                <Table striped bordered hover className="shadow-sm">
                  <thead style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>
                    <tr>
                      <th style={{ width: '80px' }}>STT</th>
                      <th>Câu hỏi</th>
                      <th>Trả lời</th>
                      <th>Đáp án</th>
                      <th style={{ width: '100px' }} className="text-center">Kết quả</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedResult.answers.map((answer, index) => (
                      <React.Fragment key={index}>
                        <tr className={answer.isCorrect ? 'table-success' : 'table-danger'}>
                          <td className="text-center">
                            <strong>{index + 1}</strong>
                            {answer.isCritical && <Badge bg="danger" className="ms-1">⚠️ Liệt</Badge>}
                          </td>
                          <td>{answer.question || answer.questionText || 'Không có dữ liệu'}</td>
                          <td>{answer.userAnswer || <em className="text-muted">Không trả lời</em>}</td>
                          <td><strong>{answer.correctAnswer || 'Không có dữ liệu'}</strong></td>
                          <td className="text-center">
                            {answer.isCorrect ? (
                              <Badge bg="success" style={{ fontSize: '1rem' }}>✓</Badge>
                            ) : (
                              <Badge bg="danger" style={{ fontSize: '1rem' }}>✗</Badge>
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
                                <strong>💡 Giải thích:</strong> {answer.explanation}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </Table>
              </>
            ) : (
              <>
                <hr />
                <Alert variant="info" className="text-center">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
                  <h5>Không có dữ liệu chi tiết</h5>
                  <p className="mb-0">Bài thi này không lưu chi tiết câu hỏi và câu trả lời. Chỉ có thống kê tổng quát.</p>
                </Alert>
              </>
            )}
          </Card.Body>
        </Card>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="text-center mb-4">
        <h2 style={{ color: '#667eea', fontWeight: 'bold' }}>
          <span style={{ fontSize: '2rem' }}>📚</span> Lịch sử thi
        </h2>
        <p className="text-muted">Xem lại các lần thi của bạn</p>
      </div>

      {history.length === 0 ? (
        <Card className="text-center shadow-sm border-0">
          <Card.Body className="p-5">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📭</div>
            <h5 className="text-muted">Bạn chưa có lịch sử thi nào</h5>
            <p className="text-muted">Hãy bắt đầu làm bài thi để xem lịch sử tại đây</p>
          </Card.Body>
        </Card>
      ) : (
        <Card className="shadow-sm border-0">
          <Card.Body className="p-0">
            <Table striped hover className="mb-0">
              <thead style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              }}>
                <tr>
                  <th>⏰ Thời gian</th>
                  <th>📝 Tên đề thi</th>
                  <th>🏍️ Loại bằng</th>
                  <th className="text-center">📊 Điểm</th>
                  <th className="text-center">✅ Kết quả</th>
                  <th className="text-center">⏱️ Thời gian làm</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {history.map((result) => (
                  <tr key={result.id}>
                    <td>{formatDate(result.createdAt)}</td>
                    <td>{result.examName}</td>
                    <td>
                      <Badge bg="info">{result.licenseType.toUpperCase()}</Badge>
                    </td>
                    <td className="text-center">
                      <strong>{result.score}/{result.totalQuestions}</strong>
                    </td>
                    <td className="text-center">
                      <Badge bg={result.isPassed ? 'success' : 'danger'} style={{ fontSize: '0.9rem' }}>
                        {result.isPassed ? '✅ ĐẠT' : '❌ KHÔNG ĐẠT'}
                      </Badge>
                    </td>
                    <td className="text-center">{formatTime(result.timeSpent)}</td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => setSelectedResult(result)}
                      >
                        👁️ Xem chi tiết
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}

export default History;
