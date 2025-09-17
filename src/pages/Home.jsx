import { Link } from "react-router-dom";
import articles from "../data/articles";

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Latest Articles</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {articles.map(article => (
          <div
            key={article.id}
            className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition"
          >
            <h4 className="text-lg font-semibold text-blue-600">{article.title}</h4>
            <p className="mt-2 text-gray-600 text-sm">{article.desc}</p>
            <Link
              to={`/article/${article.id}`}
              className="mt-4 inline-block text-sm text-blue-500 hover:underline"
            >
              Read more
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
