import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { toast } from "react-toastify";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchArticles = async () => {
    try {
      const res = await api.get("/articles");
      setArticles(res.data.articles);
    } catch (err) {
      toast.error("Failed to load articles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const deleteArticle = async (id) => {
    if (!window.confirm("Delete this article?")) return;

    try {
      await api.delete(`/articles/${id}`);

      toast.success("Article deleted");

      fetchArticles();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Articles
        </h1>

        <Link
          to="/teacher/articles/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Article
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                Title
              </th>

              <th className="text-left p-4">
                Category
              </th>

              <th className="text-left p-4">
                Created
              </th>

              <th className="text-center p-4">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td
                  colSpan={4}
                  className="text-center p-10"
                >
                  Loading...
                </td>
              </tr>
            ) : articles.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="text-center p-10"
                >
                  No Articles
                </td>
              </tr>
            ) : (
              articles.map((article) => (
                <tr
                  key={article._id}
                  className="border-t"
                >
                  <td className="p-4">
                    {article.title}
                  </td>

                  <td className="p-4">
                    {article.category}
                  </td>

                  <td className="p-4">
                    {new Date(
                      article.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-4 text-center space-x-2">

                    <Link
                      to={`/teacher/articles/edit/${article._id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() =>
                        deleteArticle(article._id)
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>
    </DashboardLayout>
  );
}