"use client";

import { Sparklines, SparklinesLine, SparklinesSpots } from "react-sparklines";

interface TrendChartProps {
  data: number[];
  up?: boolean;
}

export default function TrendChart({ data, up = true }: TrendChartProps) {
  return (
    // @ts-ignore: Sparklines children type issue
    <Sparklines data={data} width={120} height={30}>
      {/* @ts-ignore */}
      <SparklinesLine color={up ? "#34D399" : "#F87171"} style={{ strokeWidth: 2, fill: "none" }} />
      {/* @ts-ignore */}
      <SparklinesSpots />
    </Sparklines>
  );
}
