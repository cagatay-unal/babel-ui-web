export const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export const NUMERIC_SIZES = [2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64] as const;
export const STATUSES = ["success", "info", "warning", "danger"] as const;
export const VARIANTS = ["primary", "secondary", ...STATUSES] as const;
export const ORIENTATIONS = ["horizontal", "vertical"] as const;
export const ALIGNS = ["left", "center", "right"] as const;
