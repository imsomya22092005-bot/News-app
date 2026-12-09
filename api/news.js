const ALLOWED_ENDPOINTS = new Set([
  "top-headlines",
  "everything",
]);

const ALLOWED_QUERY_PARAMS = [
  "country",
  "category",
  "pageSize",
  "q",
  "language",
  "sortBy",
  "page",
  "sources",
  "domains",
  "from",
  "to",
];

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  const apiKey = process.env.NEWS_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      message: "News API is not configured",
    });
  }

  const requestedEndpoint = req.query.endpoint || "top-headlines";
  const endpoint = Array.isArray(requestedEndpoint)
    ? requestedEndpoint[0]
    : requestedEndpoint;

  if (!ALLOWED_ENDPOINTS.has(endpoint)) {
    return res.status(400).json({
      message: "Unsupported news endpoint",
    });
  }

  try {
    const params = new URLSearchParams();
    params.set("apiKey", apiKey);

    for (const key of ALLOWED_QUERY_PARAMS) {
      const value = req.query[key];

      if (typeof value === "string" && value.trim()) {
        params.set(key, value.trim());
      }
    }

    const response = await fetch(
      `https://newsapi.org/v2/${endpoint}?${params.toString()}`
    );

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    console.error("News API error:", error);

    return res.status(500).json({
      message: "Failed to fetch news",
    });
  }
}
