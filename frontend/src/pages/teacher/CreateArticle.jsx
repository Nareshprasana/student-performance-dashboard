import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../api/axios";
import { toast } from "react-toastify";

export default function CreateArticle() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [article, setArticle] = useState({
    title: "",
    category: "Technology",
    text: "",
    image: "",
    video: "",
    object3d: "",
  });

  const handleChange = (e) => {
    setArticle({
      ...article,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const contentBlocks = [];

    if (article.text)
      contentBlocks.push({
        type: "text",
        value: article.text,
      });

    if (article.image)
      contentBlocks.push({
        type: "image",
        value: article.image,
      });

    if (article.video)
      contentBlocks.push({
        type: "video",
        value: article.video,
      });

    if (article.object3d)
      contentBlocks.push({
        type: "3d",
        value: article.object3d,
      });

    try {
      setLoading(true);

      await api.post("/articles", {
        title: article.title,
        category: article.category,
        contentBlocks,
      });

      toast.success("Article Created");

      navigate("/teacher/articles");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to create article"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold mb-8">
          Create Article
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="font-semibold">
              Title
            </label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              name="title"
              value={article.title}
              onChange={handleChange}
              required
            />

          </div>

          <div>

            <label className="font-semibold">
              Category
            </label>

            <select
              name="category"
              value={article.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option>Technology</option>
              <option>Science</option>
              <option>Math</option>
              <option>English</option>
              <option>History</option>
              <option>Other</option>
            </select>

          </div>

          <div>

            <label className="font-semibold">
              Article Text
            </label>

            <textarea
              rows={6}
              name="text"
              value={article.text}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
            />

          </div>

          <div>

            <label className="font-semibold">
              Image URL
            </label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              name="image"
              value={article.image}
              onChange={handleChange}
            />

          </div>

          <div>

            <label className="font-semibold">
              Video URL
            </label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              name="video"
              value={article.video}
              onChange={handleChange}
            />

          </div>

          <div>

            <label className="font-semibold">
              3D Object URL
            </label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              name="object3d"
              value={article.object3d}
              onChange={handleChange}
            />

          </div>

          <button
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            {loading ? "Saving..." : "Create Article"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}