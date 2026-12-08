// Which practice page a task belongs to, judged by its wording
export const pageFor = (text) => {
  if (/react/i.test(text)) return '/dashboard/react';
  if (/java/i.test(text)) return '/dashboard/java';
  if (/\bhr\b|communication/i.test(text)) return '/dashboard/hr';
  return '/dashboard/dsa';
};
