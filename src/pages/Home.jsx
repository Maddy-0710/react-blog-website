import { useState } from "react";
import BlogCard from "../components/BlogCard";

function Home({ blogs, deleteBlog, isAdmin }) {

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h2>Latest Blogs</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search blogs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      {/* 🏷️ Category Filters */}
      <div style={{ marginBottom: "20px" }}>
        {["All", "Tech", "Travel", "Food", "General"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              marginRight: "10px",
              background:
                selectedCategory === cat ? "#0066ff" : "#ddd",
              color: selectedCategory === cat ? "white" : "black"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredBlogs.length === 0 && <p>No blogs found</p>}

      {filteredBlogs.map((blog) => (
        <BlogCard
  key={blog.id}
  id={blog.id}
  title={blog.title}
  desc={blog.desc}
  deleteBlog={deleteBlog}
  isAdmin={isAdmin}
/>

      ))}
    </div>
  );
}

export default Home;
