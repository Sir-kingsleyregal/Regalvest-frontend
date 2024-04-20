'use client'

import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AreaChart = (props) => {

  const { series, options, height } = props;

  return (
    <Chart
      options={options}
      type="area"
      height={height}
      series={series}
    />
  );
};

export default AreaChart;
