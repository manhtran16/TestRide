import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import Login from './components/Login.js';
import Register from './components/Register.js';
import NavBar from './components/NavBar.js';
import ExamSelector from './components/ExamSelector.js';
import ExamPage from './components/ExamPage.js';
import Results from './components/Results.js';
import History from './components/History.js';
import AdminDashboard from './components/AdminDashboard.js';
import QuestionManager from './components/QuestionManager.js';
import UserManager from './components/UserManager.js';
import Footer from './components/Footer.js';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedExam, setSelectedExam] = useState(null);
  const [examResult, setExamResult] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentPage('examSelector');
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentPage(user.role === 'admin' ? 'adminDashboard' : 'examSelector');
  };

  const handleRegister = () => {
    setCurrentPage('login');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setCurrentPage('login');
    setSelectedExam(null);
    setExamResult(null);
  };

  const handleStartExam = (examData) => {
    setSelectedExam(examData);
    setCurrentPage('exam');
  };

  const handleExamComplete = (result) => {
    setExamResult(result);
    setCurrentPage('results');
  };

  const handleBackToExams = () => {
    setSelectedExam(null);
    setExamResult(null);
    setCurrentPage('examSelector');
  };

  const renderPage = () => {
    if (!currentUser && currentPage === 'login') {
      return <Login onLogin={handleLogin} onRegister={() => setCurrentPage('register')} />;
    }

    if (!currentUser && currentPage === 'register') {
      return <Register onRegister={handleRegister} onBack={() => setCurrentPage('login')} />;
    }

    if (!currentUser) {
      return <Login onLogin={handleLogin} onRegister={() => setCurrentPage('register')} />;
    }

    if (currentUser.role === 'admin') {
      switch (currentPage) {
        case 'adminDashboard':
          return <AdminDashboard />;
        case 'questions':
          return <QuestionManager />;
        case 'users':
          return <UserManager />;
        default:
          return <AdminDashboard />;
      }
    }

    switch (currentPage) {
      case 'examSelector':
        return <ExamSelector onStartExam={handleStartExam} />;
      case 'exam':
        return <ExamPage examData={selectedExam} onComplete={handleExamComplete} userId={currentUser.id} />;
      case 'results':
        return <Results result={examResult} onBackToExams={handleBackToExams} />;
      case 'history':
        return <History userId={currentUser.id} />;
      default:
        return <ExamSelector onStartExam={handleStartExam} />;
    }
  };

  return (
    <>
      {currentUser && (
        <NavBar 
          user={currentUser} 
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
        />
      )}
      <Container className="mt-4">
        {renderPage()}
      </Container>
      <Footer />
    </>
  );
}

export default App;
