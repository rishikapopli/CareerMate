import { Brain } from '@phosphor-icons/react';
import './Footer.css';

const links = {
  Product: ['Features', 'AI Interview', 'Resume Analyzer', 'Quizzes', 'Progress'],
  Resources: ['Documentation', 'Blog', 'Community', 'Support'],
  Company: ['About', 'Careers', 'Contact', 'Press'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <Brain size={24} weight="duotone" />
              <span>CareerMate</span>
            </a>
            <p className="footer__desc">
              AI-powered interview preparation platform. Practice smarter, identify weaknesses, and become interview-ready.
            </p>
          </div>

          <div className="footer__links">
            {Object.entries(links).map(([category, items]) => (
              <div key={category} className="footer__col">
                <h4 className="footer__col-title">{category}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="footer__link">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 CareerMate. All rights reserved.</p>
          <p className="footer__note">An AI-powered interview preparation platform.</p>
        </div>
      </div>
    </footer>
  );
}
