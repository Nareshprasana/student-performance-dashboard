import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../api/axios";
import { toast } from "react-toastify";

export default function Highlights() {
  const [highlights, setHighlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHighlights();
  }, []);

  const fetchHighlights = async () => {
    try {
      const res = await api.get("/student/highlights");
      setHighlights(res.data.highlights || []);
    } catch (err) {
      toast.error("Failed to load highlights");
    } finally {
      setLoading(false);
    }
  };

  const deleteHighlight = async (id) => {
    if (!window.confirm("Delete this highlight?")) return;

    try {
      await api.delete(`/student/highlights/${id}`);

      toast.success("Highlight deleted");

      fetchHighlights();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        My Highlights
      </h1>

      {loading ? (
        <div className="text-center py-10">
          Loading...
        </div>
      ) : highlights.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          No highlights found.
        </div>
      ) : (
        <div className="space-y-6">
          {highlights.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl shadow p-6"
            >
              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-xl font-semibold">
                    {item.articleId?.title}
                  </h2>

                  <p className="text-sm text-blue-600 mt-1">
                    {item.articleId?.category}
                  </p>

                </div>

                <button
                  onClick={() => deleteHighlight(item._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

              <div className="mt-5 bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded">

                <strong>Highlighted Text</strong>

                <p className="mt-2 italic">
                  "{item.text}"
                </p>

              </div>

              {item.note && (
                <div className="mt-5">

                  <strong>Note</strong>

                  <p className="mt-2 text-gray-700">
                    {item.note}
                  </p>

                </div>
              )}

              <p className="text-xs text-gray-400 mt-5">
                {new Date(item.createdAt).toLocaleString()}
              </p>

            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}