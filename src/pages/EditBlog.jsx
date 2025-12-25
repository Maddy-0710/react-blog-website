import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditBlog({ blogs, updateBlog }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = blogs.find((b) => b.id === parseInt(id));

  const [title, setTitle] = useState(blog.title);
  const [desc, setDesc] = useState(blog.desc);
  const [content, setContent] = useState(blog.content);
  const [category, setCategory] = useState(blog.category);


  function handleSubmit(e) {
    e.preventDefault();

    updateBlog({
  id: blog.id,
  title,
  desc,
  content,
  category
});


    navigate("/");
  }

  return (
    <div className="container">
      <h2>Edit Blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <br /><br />

        <textarea
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <br /><br />

        <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="Tech">Tech</option>
  <option value="Travel">Travel</option>
  <option value="Food">Food</option>
  <option value="General">General</option>
</select>

<br /><br />


        <button type="submit">Update Blog</button>
      </form>
    </div>
  );
}

export default EditBlog;
