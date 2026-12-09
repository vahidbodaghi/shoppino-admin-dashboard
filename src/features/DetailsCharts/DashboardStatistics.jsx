import ReactECharts from "echarts-for-react";

export default function DashboardStatistics() {
  const months = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
  ];

  const revenue = [
    1200, 1800, 1500, 2400,
    2100, 3200, 2800, 3900,
    3500, 4600, 4200, 5800,
  ];

  const option = {
    backgroundColor: "transparent",

    grid: {
      left: 15,
      right: 20,
      top: 30,
      bottom: 25,
      containLabel: true,
    },

    tooltip: {
      trigger: "axis",
      backgroundColor: "#ffffff",
      borderColor: "#eeeaf8",
      borderWidth: 1,
      padding: 12,
      textStyle: {
        color: "#25213b",
        fontSize: 12,
      },

      formatter: function (params) {
        const item = params[0];

        return `
          <div style="min-width: 150px; font-family: Inter, sans-serif;">
            <div style="
              color: #9290a0;
              font-size: 12px;
              margin-bottom: 8px;
            ">
              ${item.name}
            </div>

            <div style="
              color: #6425ff;
              font-size: 20px;
              font-weight: 700;
            ">
              $${Number(item.value).toLocaleString("en-US")}
            </div>

            <div style="
              color: #9290a0;
              font-size: 11px;
              margin-top: 6px;
            ">
              Monthly Revenue
            </div>
          </div>
        `;
      },
    },

    xAxis: {
      type: "category",
      boundaryGap: false,
      data: months,

      axisLine: {
        show: false,
      },

      axisTick: {
        show: false,
      },

      axisLabel: {
        color: "#9290a0",
        fontSize: 11,
        margin: 15,
      },
    },

    yAxis: {
      type: "value",

      axisLine: {
        show: false,
      },

      axisTick: {
        show: false,
      },

      axisLabel: {
        color: "#9290a0",
        fontSize: 11,
        formatter: (value) => `$${value / 1000}k`,
      },

      splitLine: {
        lineStyle: {
          color: "#f0eef5",
          type: "dashed",
        },
      },
    },

    series: [
      {
        name: "Revenue",
        type: "line",
        data: revenue,

        smooth: true,

        symbol: "circle",
        symbolSize: 8,

        showSymbol: false,

        lineStyle: {
          color: "#6425ff",
          width: 3,
        },

        itemStyle: {
          color: "#6425ff",
          borderColor: "#ffffff",
          borderWidth: 3,
        },

        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,

            colorStops: [
              {
                offset: 0,
                color: "rgba(100, 37, 255, 0.30)",
              },
              {
                offset: 0.6,
                color: "rgba(158, 198, 250, 0.15)",
              },
              {
                offset: 1,
                color: "rgba(255, 255, 255, 0.02)",
              },
            ],
          },
        },

        emphasis: {
          focus: "series",
          scale: true,
          itemStyle: {
            color: "#a6f7e2",
            borderColor: "#6425ff",
            borderWidth: 2,
          },
        },
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-[#25213b]">
          Revenue Overview
        </h3>

        <p className="mt-1 text-xs text-gray-400">
          Monthly revenue performance
        </p>
      </div>

      <ReactECharts
        option={option}
        style={{ height: "320px", width: "100%" }}
        notMerge={true}
        lazyUpdate={true}
      />
    </div>
  );
}
