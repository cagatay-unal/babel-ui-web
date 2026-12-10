import type { SIZES, NUMERIC_SIZES, STATUSES, ORIENTATIONS, ALIGNS } from "@/shared/constants";

export type Size = (typeof SIZES)[number];
export type NumericSize = (typeof NUMERIC_SIZES)[number];
export type Status = (typeof STATUSES)[number];
export type Orientation = (typeof ORIENTATIONS)[number];
export type Align = (typeof ALIGNS)[number];
