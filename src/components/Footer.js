import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="footer mt-5">
      <Container>
        <div className="footer-content">
          <div className="row text-center text-md-start">
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="footer-title">
                <span style={{ fontSize: '1.5rem' }}>🏍️</span> Thi bằng lái xe máy
              </h5>
              <p className="footer-text">
                Hệ thống ôn thi bằng lái xe máy trực tuyến. Giúp bạn ôn tập và thi thử hiệu quả.
              </p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="footer-title">📚 Thông tin</h5>
              <ul className="footer-links">
                <li>📝 100 câu hỏi ôn tập</li>
                <li>📄 6 đề thi cố định</li>
                <li>🎲 Thi ngẫu nhiên</li>
                <li>📊 Thống kê chi tiết</li>
              </ul>
            </div>
            <div className="col-md-4">
              <h5 className="footer-title">📞 Liên hệ</h5>
              <ul className="footer-links">
                <li>📧 Email: support@thilaixe.com</li>
                <li>📱 Hotline: 1900-xxxx</li>
                <li>🏢 Địa chỉ: TP.HCM</li>
              </ul>
            </div>
          </div>
          <hr className="footer-divider" />
          <div className="text-center footer-copyright">
            <p className="mb-0">
              © 2025 Hệ thống thi bằng lái xe máy. 
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
