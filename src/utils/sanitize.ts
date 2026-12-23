/**
 * Strips HTML-like tags and trims whitespace for safe client-side form inputs.
 */
export const sanitizeText = (input: string): string => {
  return input.replace(/[<>]/g, '').trim();
};

export const sanitizeEmail = (input: string): string => {
  return sanitizeText(input).toLowerCase();
};
