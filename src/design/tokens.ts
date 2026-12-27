// Цвета PRISMA. Ключи также доступны как CSS-переменные --prisma-*.
export const palette = {
  green: "#00e37a",
  violet: "#5a5ad6",
  lilac: "#deddf7",
  milk: "#faf8f2",
  ink: "#0a0a0a",
  white: "#ffffff",
  paper: "#f2f2f2",
  cover: "#f4f3fa",
} as const;

export const brandVariables = Object.fromEntries(
  Object.entries(palette).map(([name, value]) => [`--prisma-${name}`, value]),
) as React.CSSProperties;

export const board = {
  width: 250,
  radius: 22,
  dialogRadius: 28,
  columnGap: 16,
  rowGap: 28,
} as const;

export const boardVariables = Object.fromEntries(
  Object.entries(board).map(([name, value]) => [`--pin-${name}`, `${value}px`]),
) as React.CSSProperties;
