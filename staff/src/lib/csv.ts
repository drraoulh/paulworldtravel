/** Les libellés sont saisis par les employés : une cellule qui commence par = + - @ serait lue comme une formule par Excel. */
export const csvCell = (v: string | number) => {
  let s = String(v);
  if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
