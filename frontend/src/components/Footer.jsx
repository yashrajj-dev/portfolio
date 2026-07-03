import { NavLink } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import SocialIcons from './SocialIcons';
import './Footer.css';

const Footer = () => {
  const { data: social } = useFetch('/social');
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div>
            <div className="footer__brand">Aarav Sharma</div>
            <p className="footer__tagline">Full stack developer building clean, reliable web products.</p>
          </div>

          <nav className="footer__nav">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          {social && <SocialIcons social={social} />}
        </div>

        <div className="footer__bottom">
          <span>© {year} Aarav Sharma. All rights reserved.</span>
          <span>Built with React &amp; Express.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
