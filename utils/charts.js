export const lineChartDataTotalSpent = [
  {
    name: "Revenue",
    data: [50, 64, 48, 66, 49, 68],
    color: "#2B3674",
  },
  {
    name: "Profit",
    data: [30, 40, 24, 46, 20, 46],
    color: "#F55425",
  },
];

export const lineChartOptionsTotalSpent = {
  legend: {
    show: false,
  },
  theme: {
    mode: "light",
  },
  chart: {
    type: "line",

    toolbar: {
      show: false,
    },
  },

  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: "smooth",
  },

  tooltip: {
    style: {
      fontSize: "12px",
      fontFamily: 'Euclid Circular A',
      backgroundColor: "#000000"
    },
    theme: 'dark',
    x: {
      format: "dd/MM/yy HH:mm",
    },

  },
  grid: {
    show: true,
  },
  xaxis: {
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      style: {
        colors: "#A3AED0",
        fontSize: "12px",
        fontWeight: "500",
      },
    },
    type: "text",
    range: undefined,
    categories: ["SEP", "OCT", "NOV", "DEC", "JAN", "FEB"],
  },

  yaxis: {
    show: false,
  },
};


// DOUGHT CHART
export const donutChartOptions = {
  labels: ["Investment", "Deposit", "Withdrawal", "Savings"],
  colors: ["#8E48EF", "#006AFF", "#FF6666", "#42BD53"],
  chart: {
    width: "20px",
    type: "donut",
  },
  plotOptions: {
    pie: {
      donut: {
        labels: {
          show: true,
        },
      },
    },
  },
  labels: ["Investment", "Deposit", "Withdrawal", "Savings"],
  legend: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  fill: {
    colors: ["#8E48EF", "#006AFF", "#FF6666", "#42BD53"],
  },
  tooltip: {
    enabled: true,
    theme: "dark",
    style: {
      fontSize: "12px",
      fontFamily: 'Euclid Circular A',
      backgroundColor: "#000000",
    },
  },
  responsive: [
    {
      breakpoint: undefined,
      options: {
        chart: {
          height: 250,
        },
      },
    },
  ]
};

export const donutChartData = [25, 15, 25, 35];
