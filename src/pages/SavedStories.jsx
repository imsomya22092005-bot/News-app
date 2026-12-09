import { useState } from "react";
import { Link } from "react-router-dom";

function getSavedArticles() {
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

function persistSavedArticles(articles) {
  try {
    localStorage.setItem("savedArticles", JSON.stringify(articles));
    return true;
  } catch (error) {
    console.error("Could not update saved stories:", error);
    return false;
  }
}

function getArticleKey(article) {
  return article.url || `${article.title || "untitled"}-${article.publishedAt || ""}`;
}

function rememberArticle(article) {
  const articleId = encodeURIComponent(
    article.url || article.title || getArticleKey(article)
  );

  try {
    sessionStorage.setItem(`article-${articleId}`, JSON.stringify(article));
  } catch (error) {
    console.error("Could not save article for this session:", error);
  }
}

function SavedStories() {
  const [savedStories, setSavedStories] = useState(getSavedArticles);

  const removeStory = (articleToRemove) => {
    const updatedStories = savedStories.filter(
      (story) => getArticleKey(story) !== getArticleKey(articleToRemove)
    );

    if (persistSavedArticles(updatedStories)) {
      setSavedStories(updatedStories);
    }
  };

  return (
    <main className="saved-page">
      <div className="saved-header">
        <span className="eyebrow">YOUR COLLECTION</span>
        <h1>
          SAVED <span>STORIES</span>
        </h1>
        <p>Stories you saved to read later.</p>
      </div>

      {savedStories.length === 0 ? (
        <div className="empty-saved">
          <div className="empty-icon">♡</div>
          <h2>No saved stories yet</h2>
          <p>Save a story and it will appear here.</p>
          <Link to="/" className="back-home">
            Explore stories →
          </Link>
        </div>
      ) : (
        <div className="saved-grid">
          {savedStories.map((article) => {
            const articleId = encodeURIComponent(
              article.url || article.title || getArticleKey(article)
            );

            return (
              <article className="saved-card" key={getArticleKey(article)}>
                {article.urlToImage ? (
                  <img
                    src={article.urlToImage}
                    alt={article.title || "Saved news story"}
                    loading="lazy"
                  />
                ) : (
                  <div className="saved-image-placeholder">
                    NO IMAGE
                  </div>
                )}

                <div className="saved-card-content">
                  <span className="article-source">
                    {article.source?.name || "NEWS"}
                  </span>

                  <h2>
                    <Link
                      to={`/news/${articleId}`}
                      state={{ article }}
                      onClick={() => rememberArticle(article)}
                    >
                      {article.title || "Untitled story"}
                    </Link>
                  </h2>

                  <p>
                    {article.description ||
                      "Read the complete story for more details."}
                  </p>

                  <div className="saved-card-footer">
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
                    </span>

                    <button
                      type="button"
                      onClick={() => removeStory(article)}
                      aria-label={`Remove ${article.title || "story"} from saved stories`}
                    >
                      Remove ♥
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default SavedStories;
