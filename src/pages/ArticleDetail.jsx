import { useParams, Link } from "react-router-dom";
import articles from "../data/articles";

const ArticleDetail = () => {
  const { id } = useParams();
  const article = articles.find((a) => a.id === parseInt(id));

  if (!article) {
    return (
      <p className="text-center py-12 text-gray-600">
        Artikel tidak ditemukan.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition">
        <h2 className="text-3xl font-bold text-gray-800">{article.title}</h2>
        <p className="mt-6 text-gray-700 leading-relaxed">{article.content}</p>
        <Link
          to="/"
          className="mt-8 inline-block text-blue-500 font-medium hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ArticleDetail;
