import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../api/axios";
import { toast } from "react-toastify";

export default function EditArticle() {
  const { id } = useParams();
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

  useEffect(() => {
    loadArticle();
  }, []);

  const loadArticle = async () => {
    try {
      const res = await api.get(`/articles/${id}`);

      const data = res.data.article;

      const blocks = data.contentBlocks || [];

      setArticle({
        title: data.title,
        category: data.category,
        text: blocks.find((b) => b.type === "text")?.value || "",
        image: blocks.find((b) => b.type === "image")?.value || "",
        video: blocks.find((b) => b.type === "video")?.value || "",
        object3d: blocks.find((b) => b.type === "3d")?.value || "",
      });
    } catch (err) {
      toast.error("Failed to load article");
    }
  };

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
      contentBlocks.push({ type: "text", value: article.text });

    if (article.image)
      contentBlocks.push({ type: "image", value: article.image });

    if (article.video)
      contentBlocks.push({ type: "video", value: article.video });

    if (article.object3d)
      contentBlocks.push({ type: "3d", value: article.object3d });

    try {
      setLoading(true);

      await api.put(`/articles/${id}`, {
        title: article.title,
        category: article.category,
        contentBlocks,
      });

      toast.success("Article Updated");

      navigate("/teacher/articles");
    } catch (err) {
      toast.error("Update Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold mb-8">
          Edit Article
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            className="w-full border p-3 rounded-lg"
            name="title"
            value={article.title}
            onChange={handleChange}
          />

          <select
            className="w-full border p-3 rounded-lg"
            name="category"
            value={article.category}
            onChange={handleChange}
          >
            <option>Technology</option>
            <option>Science</option>
            <option>Math</option>
            <option>English</option>
            <option>History</option>
            <option>Other</option>
          </select>

          <textarea
            rows={6}
            className="w-full border p-3 rounded-lg"
            name="text"
            value={article.text}
            onChange={handleChange}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Image URL"
            name="image"
            value={article.image}
            onChange={handleChange}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Video URL"
            name="video"
            value={article.video}
            onChange={handleChange}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="3D Object URL"
            name="object3d"
            value={article.object3d}
            onChange={handleChange}
          />

          <button
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Article"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}