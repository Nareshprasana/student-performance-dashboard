const colors = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  orange: "bg-orange-500",
};

export default function StatCard({
  title,
  value,
  color = "blue",
}) {
  return (
    <div
      className={`${colors[color]} rounded-xl shadow text-white p-6`}
    >
      <h3 className="text-sm opacity-90">{title}</h3>

      <h1 className="text-4xl font-bold mt-3">{value}</h1>
    </div>
  );
}