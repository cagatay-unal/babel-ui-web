import type { HTMLAttributes } from "react";
import type { SizeProps, NumericSize } from "@types";

export type SkeletonSize = Exclude<NumericSize, 2 | 4 | 8>;

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement>, SizeProps<SkeletonSize> {
  shape?: "circle" | false;
  width?: string;
  height?: string;
  radius?: string;
}
