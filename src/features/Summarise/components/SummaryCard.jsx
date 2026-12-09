export default function SummaryCard({
  title,
  value,
  Icon,
  color = "#6425ff",
  percentage,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon className="text-blue-500" />
        </div>
      </div>

      <div className="mt-5">
        <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
        <p className="mt-1 text-sm text-gray-500">{title}</p>
      </div>
    </div>
  );
}