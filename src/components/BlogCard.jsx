import { Link } from "react-router-dom";

function BlogCard({ id, title, desc, deleteBlog, isAdmin }) {
  return (
    <div className="blog-card">
      <h3>{title}</h3>
      <p>{desc}</p>

      <Link to={`/blog/${id}`}>Read More</Link>

      <br /><br />

      <Link to={`/edit/${id}`}>
        <button style={{ marginRight: "10px" }}>Edit</button>
      </Link>

      <button
        onClick={() => deleteBlog(id)}
        style={{ background: "crimson" }}
      >
        Delete
      </button>
    </div>
  );
}

export default BlogCard;
