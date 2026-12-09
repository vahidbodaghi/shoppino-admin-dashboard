
import ReactECharts from "echarts-for-react";
import useFetch from "../../hooks/useFetch";

export default function DashboardStatistics() {
  const {
    data: users,
    loading: usersLoading,
    error: usersError,
  } = useFetch("users");

  const {
    data: products,
    loading: productsLoading,
    error: productsError,
  } = useFetch("products");

  const {
    data: tickets,
    loading: ticketsLoading,
    error: ticketsError,
  } = useFetch("tickets");

  const {
    data: admins,
    loading: adminsLoading,
    error: adminsError,
  } = useFetch("admins");

  const loading =
    usersLoading ||
    productsLoading ||
    ticketsLoading ||
    adminsLoading;

  const error =
    usersError ||
    productsError ||
    ticketsError ||
    adminsError;

  if (loading) return <p>Loading statistics...</p>;

  if (error) return <p>{error}</p>;

  // تعداد رکوردهای هر بخش از Firebase
  const getCount = (data) =>
    data ? Object.keys(data).length : 0;

  const statistics = [
    {
      name: "Users",
      value: getCount(users),
      description: "Total registered users",
      color: "#6425ff",
    },
    {
      name: "Products",
      value: getCount(products),
      description: "Products available in your store",
      color: "#9ec6fa",
    },
    {
      name: "Tickets",
      value: getCount(tickets),
      description: "Customer support tickets",
      color: "#a6f7e2",
    },
    {
      name: "Admins",
      value: getCount(admins),
      description: "Active dashboard administrators",
      color: "#ffe5a5",
    },
  ];

  const option = {
    backgroundColor: "transparent",

    grid: {
      left: 15,
      right: 20,
      top: 35,
      bottom: 25,
      containLabel: true,
    },

    tooltip: {
      trigger: "axis",
      backgroundColor: "transparent",
      borderWidth: 0,
      padding: 0,
      extraCssText: "box-shadow: none;",

      axisPointer: {
        type: "shadow",
        shadowStyle: {
          color: "rgba(100, 37, 255, 0.06)",
        },
      },

      formatter: function (params) {
        const item = params[0];
        const statistic = statistics[item.dataIndex];

        return `
          <div style="
            min-width: 210px;
            padding: 16px;
            border: 1px solid #eeeaf8;
            border-radius: 14px;
            background: #ffffff;
            font-family: Inter, sans-serif;
            box-shadow: 0 8px 30px rgba(37, 33, 59, 0.10);
          ">
            <div style="
              color: #9290a0;
              font-size: 12px;
              margin-bottom: 10px;
            ">
              ${statistic.name}
            </div>

            <div style="
              color: ${statistic.color};
              font-size: 25px;
              font-weight: 700;
              margin-bottom: 10px;
            ">
              ${Number(statistic.value).toLocaleString("en-US")}
            </div>

            <div style="
              height: 1px;
              background: #f0eef5;
              margin: 12px 0;
            "></div>

            <p style="
              color: #686477;
              font-size: 12px;
              line-height: 1.6;
              margin: 0;
            ">
              ${statistic.description}
            </p>
          </div>
        `;
      },
    },

    xAxis: {
      type: "category",
      data: statistics.map((item) => item.name),

      axisLine: { show: false },
      axisTick: { show: false },

      axisLabel: {
        color: "#9290a0",
        fontSize: 12,
        margin: 15,
      },
    },

    yAxis: {
      type: "value",
      axisLine: { show: false },
      axisTick: { show: false },

      axisLabel: {
        color: "#9290a0",
        fontSize: 11,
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
        name: "Statistics",
        type: "bar",

        data: statistics.map((item) => ({
          value: item.value,
          itemStyle: {
            color: item.color,
            borderRadius: [8, 8, 0, 0],
          },
        })),

        barWidth: "38%",
        showBackground: true,

        backgroundStyle: {
          color: "#f7f5ff",
          borderRadius: [8, 8, 0, 0],
        },

        emphasis: {
          itemStyle: {
            opacity: 0.8,
          },
        },
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: "400px", width: "100%" }}
      notMerge={true}
      lazyUpdate={true}
    />
  );
}
