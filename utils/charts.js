export const lineChartDataTotalSpent = [
  {
    name: "Profit",
    data: [31, 40, 28, 51, 42, 109, 100, 13, 14, 15, 16, 17], 
    color: "#8E48EF",
  },
  {
    name: "Revenue",
    data: [11, 32, 45, 32, 34, 52, 41, 34, 25, 23, 45, 45],
    color: "#22C55E",
  }
];


export const lineChartOptionsTotalSpent = {
  legend: {
    show: false,
  },
  theme: {
    mode: "light",
  },
  chart: {
    type: "area",

    toolbar: {
      show: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: "smooth",
    width: 3,
    lineCap: "round",
  },
  tooltip: {
    style: {
      fontSize: "10px",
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
    borderColor: '#F2F2F2'
  },
  xaxis: {
    axisBorder: {
      show: true,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      style: {
        colors: "#000",
        fontSize: "10px",
        fontWeight: "500",
        fontFamily: 'Euclid Circular A',
      },
    },
    type: "text",
    range: undefined,
    categories: [
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
      "JAN",
    ],
  },
  yaxis: {
    show: false,
    tickAmount: 4,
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

export const polarAreaChartOptions = {
  series: [42, 47, 52, 58, 65],
  options: {
    chart: {
      width: 380,
      type: 'polarArea'
    },
    labels: ['Investment', 'Deposit', 'Withdrawal', 'Savings'],
    fill: {
      opacity: 1
    },
    stroke: {
      width: 1,
      colors: undefined
    },
    yaxis: {
      show: false
    },
    legend: {
      position: 'bottom'
    },
    plotOptions: {
      polarArea: {
        rings: {
          strokeWidth: 0
        },
        spokes: {
          strokeWidth: 0
        },
      }
    },
    theme: {
      monochrome: {
        enabled: true,
        shadeTo: 'light',
        shadeIntensity: 0.6
      }
    }
  },
};


export const donutChartData = [25, 15, 25, 35];
