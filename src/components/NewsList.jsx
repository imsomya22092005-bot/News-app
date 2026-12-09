import NewsItem from "./NewsItem";

function NewsList({ news }) {
  return (
    <div className="news-grid">
      {news.map((article, index) => (
        <NewsItem
          key={
            article.url ||
            `${article.title || "story"}-${article.publishedAt || index}`
          }
          article={article}
          index={index}
        />
      ))}
    </div>
  );
}

export default NewsList;
