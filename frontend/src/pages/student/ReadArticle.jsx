import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../api/axios";
import { toast } from "react-toastify";

export default function ReadArticle() {
  const { id } = useParams();

  const [article, setArticle] = useState(null);
  const [selectedText, setSelectedText] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    loadArticle();

    const startTime = Date.now();

    return () => {
      const duration = Math.floor((Date.now() - startTime) / 1000);

      api.post("/tracking", {
        articleId: id,
        duration,
      });
    };
  }, []);

  const loadArticle = async () => {
    try {
      const res = await api.get(`/articles/${id}`);
      setArticle(res.data.article);
    } catch (err) {
      toast.error("Unable to load article");
    }
  };

  const handleSelection = () => {
    const text = window.getSelection().toString();

    if (text.length > 0) {
      setSelectedText(text);
    }
  };

  const saveHighlight = async () => {
    if (!selectedText) {
      toast.error("Select some text first");
      return;
    }

    try {
      await api.post("/student/highlights", {
        articleId: id,
        text: selectedText,
        note,
      });

      toast.success("Highlight Saved");

      setSelectedText("");
      setNote("");
    } catch (err) {
      toast.error("Failed to save highlight");
    }
  };

  if (!article) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          Loading...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-4xl font-bold mb-3">
          {article.title}
        </h1>

        <p className="text-blue-600 mb-8">
          {article.category}
        </p>

        <div
          className="space-y-6"
          onMouseUp={handleSelection}
        >
          {article.contentBlocks?.map((block, index) => {
            if (block.type === "text") {
              return (
                <p
                  key={index}
                  className="leading-8 text-gray-700"
                >
                  {block.value}
                </p>
              );
            }

            if (block.type === "image") {
              return (
                <img
                  key={index}
                  src={block.value}
                  alt=""
                  className="rounded-xl w-full"
                />
              );
            }

            if (block.type === "video") {
              return (
                <iframe
                  key={index}
                  src={block.value}
                  title="video"
                  className="w-full h-96 rounded-xl"
                />
              );
            }

            if (block.type === "3d") {
              return (
                <a
                  key={index}
                  href={block.value}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  Open 3D Object
                </a>
              );
            }

            return null;
          })}
        </div>

        <div className="mt-10 border-t pt-8">

          <h2 className="text-xl font-bold mb-4">
            Save Highlight
          </h2>

          <textarea
            className="w-full border rounded-lg p-3 mb-4"
            rows={4}
            placeholder="Selected text will appear here..."
            value={selectedText}
            readOnly
          />

          <textarea
            className="w-full border rounded-lg p-3"
            rows={3}
            placeholder="Add your notes..."
            value={note}
            onChange={(e) =>
              setNote(e.target.value)
            }
          />

          <button
            onClick={saveHighlight}
            className="mt-5 bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Save Highlight
          </button>

        </div>

      </div>
    </DashboardLayout>
  );
}