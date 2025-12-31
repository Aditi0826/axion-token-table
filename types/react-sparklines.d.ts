declare module "react-sparklines" {
  import * as React from "react";

  export interface SparklinesProps {
    data: number[];
    width?: number;
    height?: number;
    margin?: number;
  }

  export class Sparklines extends React.Component<
    SparklinesProps & { children?: React.ReactNode }
  > {}

  export interface SparklinesLineProps {
    color?: string;
    style?: React.CSSProperties;
  }

  export class SparklinesLine extends React.Component<SparklinesLineProps> {}
  export class SparklinesSpots extends React.Component {}
}
