import type { HTMLAttributes } from "react";
import type { OrientationProps, AlignProps } from "@types";

export interface DividerProps extends HTMLAttributes<HTMLDivElement>, OrientationProps, AlignProps {
  variant?: "solid" | "dotted" | "dashed";
  label?: string;
}
