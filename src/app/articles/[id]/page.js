export default async function SingleArticlePage({ params }) {
  const resolvedParams = await params;
  
  const articleId = parseInt(resolvedParams.id);

  const articles = [
    { "userId": 1, "id": 1, "title": "sunt aut facere repellat...", "body": "quia et suscipit\nsuscipit recusandae..." },
    { "userId": 1, "id": 2, "title": "qui est esse", "body": "est rerum tempore vitae..." },
    { "userId": 1, "id": 3, "title": "ea molestias quasi...", "body": "et iusto sed quo iure..." },
    { "userId": 1, "id": 4, "title": "eum et est occaecati", "body": "ullam et saepe reiciendis..." },
    { "userId": 1, "id": 5, "title": "nesciunt quas odio", "body": "repudiandae veniam quaerat..." }
  ];

  const post = articles.find((a) => a.id === articleId);

  if (!post) {
    return <h2 style={{ color: "red" }}>Article Not Found!</h2>;
  }

  return (
    <div style={{ padding: "2rem", backgroundColor: "#f9f9f9", borderRadius: "8px", borderLeft: "5px solid #0070f3" }}>
      <h1 style={{ color: "#222" }}>{post.title}</h1>
      <p style={{ color: "#555", lineHeight: "1.8", fontSize: "1.2rem", marginTop: "20px", whiteSpace: "pre-wrap" }}>
        {post.body}
      </p>
    </div>
  );
}