import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../api/axios";

export default function StudentArticles() {
  const [articles, setArticles] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    loadArticles();
  }, []);

  useEffect(() => {
    let data = articles;

    if (search) {
      data = data.filter((a) =>
        a.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      data = data.filter((a) => a.category === category);
    }

    setFiltered(data);
  }, [search, category, articles]);

  const loadArticles = async () => {
    try {
      const res = await api.get("/articles");
      setArticles(res.data.articles);
      setFiltered(res.data.articles);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Articles
      </h1>

      <div className="flex gap-4 mb-6">

        <input
          placeholder="Search article..."
          className="border rounded-lg p-3 flex-1"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="border rounded-lg p-3"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="">All</option>
          <option>Technology</option>
          <option>Science</option>
          <option>Math</option>
          <option>English</option>
          <option>History</option>
          <option>Other</option>
        </select>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filtered.map((article) => (

          <div
            key={article._id}
            className="bg-white rounded-xl shadow p-5"
          >

            <h2 className="text-xl font-bold">
              {article.title}
            </h2>

            <p className="text-gray-500 mt-2">
              {article.category}
            </p>

            <Link
              to={`/student/articles/${article._id}`}
              className="inline-block mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Read Article
            </Link>

          </div>

        ))}

      </div>
    </DashboardLayout>
  );
}