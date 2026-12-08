import mark from '../assets/logo-mark.png';

// The CareerMate C as an icon: painted in the surrounding text colour.
export default function BrandMark({ size = 20 }) {
  const mask = `url("${mark}") center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-block', flexShrink: 0, width: size, height: size, background: 'currentColor', mask, WebkitMask: mask }}
    />
  );
}
