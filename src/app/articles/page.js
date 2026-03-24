import Link from "next/link";

export default function ArticlesPage() {
  const articles = [
    { "userId": 1, "id": 1, "title": "sunt aut facere repellat...", "body": "quia et suscipit\nsuscipit recusandae..." },
    { "userId": 1, "id": 2, "title": "qui est esse", "body": "est rerum tempore vitae..." },
    { "userId": 1, "id": 3, "title": "ea molestias quasi...", "body": "et iusto sed quo iure..." },
    { "userId": 1, "id": 4, "title": "eum et est occaecati", "body": "ullam et saepe reiciendis..." },
    { "userId": 1, "id": 5, "title": "nesciunt quas odio", "body": "repudiandae veniam quaerat..." }
  ];

  return (
    <div>
      <h1>All Articles</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        {articles.map((article) => (
          <div key={article.id} style={{ padding: "15px", border: "1px solid #ccc", borderRadius: "5px" }}>
            <h2 style={{ margin: "0 0 10px 0", color: "#333" }}>{article.title}</h2>
            <Link href={`/articles/${article.id}`} style={{ color: "#0070f3", fontWeight: "bold", textDecoration: "none" }}>
              Read Full Article →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}