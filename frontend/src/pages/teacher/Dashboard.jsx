import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import StatCard from "../../components/common/StatCard";

import { getTeacherAnalytics } from "../../api/analytics";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#9333ea",
  "#f97316",
  "#dc2626",
];

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await getTeacherAnalytics();

      setDashboard(res.dashboard);
    } catch (error) {
      console.log(error);
    }
  };

  if (!dashboard)
    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Teacher Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <StatCard
          title="Articles"
          value={dashboard.articlesCreated}
          color="blue"
        />

        <StatCard
          title="Students"
          value={dashboard.totalStudentsRead}
          color="green"
        />

        <StatCard
          title="Views"
          value={dashboard.totalViews}
          color="purple"
        />

        <StatCard
          title="Categories"
          value={dashboard.categoryDistribution.length}
          color="orange"
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="font-bold mb-5">
            Articles vs Views
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <BarChart
              data={dashboard.articleViews}
            >

              <XAxis dataKey="title" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="views"
                fill="#2563eb"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="font-bold mb-5">
            Category Distribution
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={dashboard.categoryDistribution}
                dataKey="count"
                nameKey="category"
                outerRadius={100}
              >

                {dashboard.categoryDistribution.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
                      }
                    />
                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </DashboardLayout>
  );
}