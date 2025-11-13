import { useState, useEffect } from 'react';
import { Card, Button, Form, Alert, Badge, ProgressBar } from 'react-bootstrap';
import { saveExamResult } from '../services/api.js';

function ExamPage({ examData, onComplete, userId }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedQuestions, setMarkedQuestions] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(examData.examDuration * 60);
  const [startTime] = useState(new Date());
  const [showWarning, setShowWarning] = useState(false);
  const [shuffleQuestions] = useState(() => {
    return examData.questions.map(question => {
      const answersWithOriginalIndex = question.answers.map((answer, index) => ({
        ...answer,
        originalIndex: index
      }));

      const shuffled = [...answersWithOriginalIndex].sort(() => Math.random() - 0.5);

      return {
        ...question,
        answers: shuffled,
        answerMapping: shuffled.map(a => a.originalIndex)
      };
    });
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId, shuffledIndex) => {
    const question = shuffledQuestions.find(q => q.id === questionId);
    const originalIndex = question.answerMapping[shuffledIndex];
    
    setAnswers({
      ...answers,
      [questionId]: originalIndex
    });
  };

  const toggleMarkQuestion = (questionId) => {
    const newMarked = new Set(markedQuestions);
    if (newMarked.has(questionId)) {
      newMarked.delete(questionId);
    } else {
      newMarked.add(questionId);
    }
    setMarkedQuestions(newMarked);
  };

  const calculateResult = () => {
    let correctAnswers = 0;
    let wrongAnswers = 0;
    let criticalErrors = 0;
    const detailedAnswers = [];

    examData.questions.forEach(question => {
      const userAnswer = answers[question.id];
      const correctAnswerIndex = question.answers.findIndex(a => a.isCorrect);
      const isCorrect = userAnswer === correctAnswerIndex;

      if (userAnswer !== undefined) {
        if (isCorrect) {
          correctAnswers++;
        } else {
          wrongAnswers++;
          if (question.isCritical) {
            criticalErrors++;
          }
        }
      } else {
        wrongAnswers++;
      }

      detailedAnswers.push({
        questionId: question.id,
        questionText: question.question,
        question: question.question, 
        userAnswer: userAnswer !== undefined ? question.answers[userAnswer]?.text : null,
        correctAnswer: question.answers[correctAnswerIndex]?.text,
        isCorrect,
        isCritical: question.isCritical || false,
        explanation: question.explanation || ''
      });
    });

    const score = correctAnswers;
    const isPassed = criticalErrors === 0 && score >= examData.passingScore;
    const endTime = new Date();
    const timeSpent = Math.floor((endTime - startTime) / 1000);

    return {
      userId,
      licenseType: examData.licenseType,
      examType: examData.examType,
      fixedExamId: examData.fixedExamId || null,
      examName: examData.examName,
      totalQuestions: examData.totalQuestions,
      correctAnswers,
      wrongAnswers,
      criticalErrors,
      score,
      isPassed,
      timeSpent,
      answers: detailedAnswers,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      createdAt: new Date().toISOString()
    };
  };

  const handleSubmit = async () => {
    const unansweredCount = examData.questions.length - Object.keys(answers).length;
    
    if (unansweredCount > 0) {
      setShowWarning(true);
      return;
    }

    await submitExam();
  };

  const handleForceSubmit = async () => {
    setShowWarning(false);
    await submitExam();
  };

  const handleAutoSubmit = async () => {
    await submitExam();
  };

  const submitExam = async () => {
    const result = calculateResult();
    
    try {
      await saveExamResult(result);
      onComplete(result);
    } catch (error) {
      console.error('Error saving exam result:', error);
      alert('Có lỗi khi lưu kết quả thi!');
    }
  };

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / examData.questions.length) * 100;
  const question = shuffledQuestions[currentQuestion];

  return (
    <div>
      <Card className="mb-3">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center">
            <h5>{examData.examName}</h5>
            <div className="d-flex gap-3 align-items-center">
              <Badge bg={timeLeft < 300 ? 'danger' : 'info'} style={{ fontSize: '1.2rem' }}>
                ⏱️ {formatTime(timeLeft)}
              </Badge>
              <Badge bg="secondary">
                {answeredCount}/{examData.questions.length} câu
              </Badge>
            </div>
          </div>
          <ProgressBar now={progress} className="mt-2" />
        </Card.Body>
      </Card>

      {showWarning && (
        <Alert variant="warning" dismissible onClose={() => setShowWarning(false)}>
          <strong>Cảnh báo!</strong> Bạn còn {examData.questions.length - answeredCount} câu chưa trả lời. 
          <Button variant="warning" size="sm" className="ms-3" onClick={handleForceSubmit}>
            Nộp bài luôn
          </Button>
        </Alert>
      )}

      <Card>
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <h5>
              Câu {currentQuestion + 1}: {question.isCritical && <Badge bg="danger">Câu điểm liệt</Badge>}
            </h5>
            <div className="d-flex gap-2">
              <Button
                variant={markedQuestions.has(question.id) ? "warning" : "outline-warning"}
                size="sm"
                onClick={() => toggleMarkQuestion(question.id)}
                className="me-2"
              >
                {markedQuestions.has(question.id) ? " Đã đánh dấu" : " Đánh dấu"}
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion(currentQuestion - 1)}
                className="me-2"
              >
                ← Câu trước
              </Button>
              <Button
                variant="outline-secondary"
                size="sm"
                disabled={currentQuestion === examData.questions.length - 1}
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
              >
                Câu sau →
              </Button>
            </div>
          </div>

          <p className="mb-4"><strong>{question.question}</strong></p>

          <Form>
            {question.answers.map((answer, shuffledIndex) => {
              const originalIndex = question.answerMapping[shuffledIndex];
              return (
                <Form.Check
                  key={shuffledIndex}
                  type="radio"
                  id={`answer-${shuffledIndex}`}
                  name={`question-${question.id}`}
                  label={answer.text}
                  checked={answers[question.id] === originalIndex}
                  onChange={() => handleAnswerSelect(question.id, shuffledIndex)}
                  className="mb-2"
                />
              );
            })}
          </Form>

          <hr />

          <div className="d-flex flex-wrap gap-2 mb-3">
            {shuffledQuestions.map((q, index) => {
              const isAnswered = answers[q.id] !== undefined;
              const isMarked = markedQuestions.has(q.id);
              
              let variant = 'outline-secondary';
              if (isMarked && !isAnswered) {
                variant = 'warning';
              } else if (isAnswered) {
                variant = q.isCritical ? 'danger' : 'success';
              } else if (isMarked && isAnswered) {
                variant = q.isCritical ? 'danger' : 'success';
              }
              
              return (
                <Button
                  key={q.id}
                  variant={variant}
                  size="sm"
                  onClick={() => setCurrentQuestion(index)}
                  style={{
                    minWidth: '40px',
                    position: 'relative'
                  }}
                >
                  {index + 1}
                  {isMarked && <span style={{ position: 'absolute', top: '-5px', right: '-5px', fontSize: '10px' }}>🚩</span>}
                </Button>
              );
            })}
          </div>

          <div className="text-center">
            <Button variant="primary" size="lg" onClick={handleSubmit}>
              Nộp bài
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default ExamPage;
// const [shuffledQuestions] = useState(() => {
//     return examData.questions.map(question => {
//       const answersWithOriginalIndex = question.answers.map((answer, index) => ({
//         ...answer,
//         originalIndex: index
//       }));
      
//       const shuffled = [...answersWithOriginalIndex].sort(() => Math.random() - 0.5);
      
//       return {
//         ...question,
//         answers: shuffled,
//         answerMapping: shuffled.map(a => a.originalIndex)
//       };
//     });
//   });