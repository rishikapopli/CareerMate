import logoLight from '../assets/logo-light.png';
import logoDark from '../assets/logo-dark.png';
import './BrandLogo.css';

// Both are in the page; the stylesheet shows the one that suits the theme.
export default function BrandLogo() {
  return (
    <>
      <img className="brand-logo brand-logo--light" src={logoLight} alt="CareerMate" width="566" height="128" />
      <img className="brand-logo brand-logo--dark" src={logoDark} alt="CareerMate" width="566" height="128" />
    </>
  );
}
