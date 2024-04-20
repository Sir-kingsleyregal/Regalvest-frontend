'use client'

import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const LineChart = (props) => {

  const { series, options, height } = props;

  return (
    <Chart
      options={options}
      type="line"
      height={height}
      series={series}
    />
  );
};

export default LineChart;
