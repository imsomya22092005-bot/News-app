import { useState } from "react";
import { Link } from "react-router-dom";

function readSavedArticles() {
  try {
    const storedArticles = JSON.parse(
      localStorage.getItem("savedArticles") || "[]"
    );

    return Array.isArray(storedArticles)
      ? storedArticles.filter((article) => article && typeof article === "object")
      : [];
  } catch (error) {
    console.error("Could not read saved stories:", error);
    return [];
  }
}

function getArticleKey(article) {
  return article.url || `${article.title || "untitled"}-${article.publishedAt || ""}`;
}

function writeSavedArticles(articles) {
  try {
    localStorage.setItem("savedArticles", JSON.stringify(articles));
    return true;
  } catch (error) {
    console.error("Could not update saved stories:", error);
    return false;
  }
}

function NewsItem({ article, index }) {
  const articleId = encodeURIComponent(
    article.url || article.title || `story-${index}`
  );

  const [isSaved, setIsSaved] = useState(() =>
    readSavedArticles().some(
      (saved) => getArticleKey(saved) === getArticleKey(article)
    )
  );

  const text = `${article.title || ""} ${article.description || ""}`.trim();
  const wordCount = text ? text.split(/\s+/).length : 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const rememberArticle = () => {
    try {
      sessionStorage.setItem(
        `article-${articleId}`,
        JSON.stringify(article)
      );
    } catch (error) {
      console.error("Could not save article for this session:", error);
    }
  };

  const saveArticle = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const savedArticles = readSavedArticles();
    const articleKey = getArticleKey(article);
    const alreadySaved = savedArticles.some(
      (saved) => getArticleKey(saved) === articleKey
    );

    const updatedArticles = alreadySaved
      ? savedArticles.filter((saved) => getArticleKey(saved) !== articleKey)
      : [...savedArticles, article];

    if (writeSavedArticles(updatedArticles)) {
      setIsSaved(!alreadySaved);
    }
  };

  return (
    <article className="news-card">
      <div className="news-card-image">
        <Link
          to={`/news/${articleId}`}
          state={{ article }}
          className="news-image-link"
          onClick={rememberArticle}
        >
          {article.urlToImage ? (
            <img
              src={article.urlToImage}
              alt={article.title || "News story"}
              loading="lazy"
            />
          ) : (
            <div className="image-placeholder">
              NO IMAGE
            </div>
          )}
        </Link>

        <button
          type="button"
          className={`save-story ${isSaved ? "saved" : ""}`}
          onClick={saveArticle}
          aria-label={isSaved ? "Remove saved story" : "Save story"}
          aria-pressed={isSaved}
        >
          {isSaved ? "♥" : "♡"}
        </button>
      </div>

      <div className="news-card-content">
        <div className="card-top">
          <span className="article-source">
            {article.source?.name || "NEWS"}
          </span>
          <span className="card-number">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h2>
          <Link
            to={`/news/${articleId}`}
            state={{ article }}
            onClick={rememberArticle}
          >
            {article.title || "Untitled story"}
          </Link>
        </h2>

        <p>
          {article.description ||
            "Read the complete story for more details."}
        </p>

        <div className="news-card-footer">
          <span>
            {article.publishedAt
              ? new Date(article.publishedAt).toLocaleDateString(
                  "en-GB",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }
                )
              : "Date unavailable"}
            {" · "}
            {readingTime} min read
          </span>

          <Link
            to={`/news/${articleId}`}
            state={{ article }}
            className="read-more"
            onClick={rememberArticle}
          >
            Read story →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default NewsItem;
