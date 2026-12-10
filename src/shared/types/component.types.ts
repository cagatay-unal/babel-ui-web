import type { Size, NumericSize, Status, Orientation, Align } from "./common.types";

export interface SizeProps<TSize extends Size | NumericSize = Size | NumericSize> {
  size?: TSize;
}

export interface StatusProps<TStatus = Status> {
  status?: TStatus;
}

export interface OrientationProps<TOrientation = Orientation> {
  orientation?: TOrientation;
}

export interface AlignProps<TAlign = Align> {
  align?: TAlign;
}

export interface ChildrenProps {
  children?: React.ReactNode;
}

export interface ClassNameProps {
  className?: string;
}

export interface LabelProps {
  label?: string;
}

export interface IsLoadingProps {
  isLoading?: boolean;
}

export interface LoadingTextProps {
  loadingText?: string;
}

export interface DisabledProps {
  disabled?: boolean;
}

export interface OnClickProps {
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}
