
import ReactECharts from "echarts-for-react";
import useFetch from "../../hooks/useFetch";

export default function TicketsOverview() {
  const {
    data,
    loading,
    error,
  } = useFetch("tickets");

  if (loading) {
    return <p>Loading tickets...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  // تبدیل اطلاعات Firebase به آرایه
  const ticketsData = data
    ? Object.values(data)
    : [];

  // محاسبه تعداد تیکت‌ها بر اساس وضعیت
  const tickets = [
    {
      name: "Open",
      value: ticketsData.filter(
        (ticket) => ticket.status?.toLowerCase() === "open"
      ).length,
      color: "#6425ff",
      description: "Waiting for support",
    },
    {
      name: "Pending",
      value: ticketsData.filter(
        (ticket) => ticket.status?.toLowerCase() === "pending"
      ).length,
      color: "#ffe5a5",
      description: "Awaiting customer response",
    },
    {
      name: "Resolved",
      value: ticketsData.filter(
        (ticket) => ticket.status?.toLowerCase() === "resolved"
      ).length,
      color: "#a6f7e2",
      description: "Successfully completed",
    },
  ];

  const total = ticketsData.length;

  const option = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "item",
      backgroundColor: "#ffffff",
      borderColor: "#eeeaf8",
      borderWidth: 1,
      padding: 14,

      textStyle: {
        color: "#25213b",
        fontSize: 12,
      },

      extraCssText:
        "border-radius: 14px; box-shadow: 0 8px 30px rgba(37,33,59,.10);",

      formatter: function (params) {
        const ticket = tickets.find(
          (item) => item.name === params.name
        );

        return `
          <div style="min-width:160px">
            <div style="
              font-size:13px;
              font-weight:700;
              margin-bottom:8px
            ">
              ${ticket.name} Tickets
            </div>

            <div style="
              font-size:24px;
              font-weight:700;
              color:${ticket.color}
            ">
              ${ticket.value}
            </div>

            <div style="
              font-size:11px;
              color:#9290a0;
              margin-top:6px
            ">
              ${ticket.description}
            </div>

            <div style="
              font-size:11px;
              color:#9290a0;
              margin-top:5px
            ">
              ${params.percent}% of all tickets
            </div>
          </div>
        `;
      },
    },

    series: [
      {
        name: "Tickets",
        type: "pie",
        radius: ["64%", "82%"],
        center: ["50%", "48%"],
        startAngle: 90,
        clockwise: true,
        avoidLabelOverlap: true,

        itemStyle: {
          borderRadius: 12,
          borderColor: "#ffffff",
          borderWidth: 5,
        },

        label: {
          show: false,
        },

        emphasis: {
          scale: true,
          scaleSize: 9,

          itemStyle: {
            shadowBlur: 15,
            shadowColor: "rgba(100,37,255,.15)",
          },
        },

        data: tickets.map((ticket) => ({
          name: ticket.name,
          value: ticket.value,

          itemStyle: {
            color: ticket.color,
          },
        })),
      },
    ],

    graphic: [
      {
        type: "group",
        left: "center",
        top: "39%",

        children: [
          {
            type: "text",

            style: {
              text: total.toString(),
              fill: "#25213b",
              fontSize: 32,
              fontWeight: 700,
              textAlign: "center",
            },
          },

          {
            type: "text",
            top: 38,

            style: {
              text: "Total Tickets",
              fill: "#9290a0",
              fontSize: 12,
              textAlign: "center",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#25213b]">
            Tickets Overview
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Support activity and ticket status
          </p>
        </div>

        <button className="rounded-xl border border-gray-100 px-3 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50">
          This month
        </button>
      </div>

      {/* Chart */}
      <ReactECharts
        option={option}
        style={{ height: "270px", width: "100%" }}
        notMerge={true}
        lazyUpdate={true}
      />

      {/* Statistics */}
      <div className="mt-2 space-y-4">
        {tickets.map((ticket) => {
          const percentage =
            total > 0
              ? (ticket.value / total) * 100
              : 0;

          return (
            <div key={ticket.name}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: ticket.color,
                    }}
                  />

                  <span className="text-sm font-medium text-[#25213b]">
                    {ticket.name}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">
                    {percentage.toFixed(1)}%
                  </span>

                  <span className="w-8 text-right text-sm font-bold text-[#25213b]">
                    {ticket.value}
                  </span>
                </div>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: ticket.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-5 rounded-xl bg-[#f7f5ff] p-3">
        <p className="text-xs leading-5 text-[#6425ff]">
          Your support team has resolved{" "}
          <strong>
            {total > 0
              ? ((tickets[2].value / total) * 100).toFixed(1)
              : 0}%
          </strong>{" "}
          of all tickets.
        </p>
      </div>
    </div>
  );
}
