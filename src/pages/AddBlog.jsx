import { useState } from "react";

function AddBlog({ addNewBlog }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Tech");


  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !desc || !content) {
      alert("Please fill all fields");
      return;
    }

    addNewBlog({
  title,
  desc,
  content,
  category,
});


    setTitle("");
    setDesc("");
    setContent("");
  }

  return (
    <div className="container">
      <h2>Add New Blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Short Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <br /><br />

        <textarea
          placeholder="Full Blog Content"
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

        
        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
}

export default AddBlog;
