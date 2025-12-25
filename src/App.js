import AdminLogin from "./pages/AdminLogin";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import EditBlog from "./pages/EditBlog";
import ChangePassword from "./pages/ChangePassword";





import Home from "./pages/Home";
import About from "./pages/About";
import BlogDetail from "./pages/BlogDetail";
import AddBlog from "./pages/AddBlog";
import Navbar from "./components/Navbar";

import blogsData from "./data/blogs";

function App() {
  useEffect(() => {
  if (!localStorage.getItem("adminPassword")) {
    localStorage.setItem("adminPassword", "admin123");
  }
}, []);

  const [isAdmin, setIsAdmin] = useState(
  localStorage.getItem("isAdmin") === "true"
);

  const [blogs, setBlogs] = useState(() => {
  const savedBlogs = localStorage.getItem("blogs");
  return savedBlogs ? JSON.parse(savedBlogs) : blogsData;
});

const [darkMode, setDarkMode] = useState(false);
useEffect(() => {
  localStorage.setItem("blogs", JSON.stringify(blogs));
}, [blogs]);
useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}, [darkMode]);



  function addNewBlog(blog) {
    const newBlog = {
      id: blogs.length + 1,
      ...blog
    };
    setBlogs([newBlog, ...blogs]);
  }
function deleteBlog(id) {
  const updatedBlogs = blogs.filter((blog) => blog.id !== id);
  setBlogs(updatedBlogs);
}
function updateBlog(updatedBlog) {
  const updatedBlogs = blogs.map((blog) =>
    blog.id === updatedBlog.id ? updatedBlog : blog
  );
  setBlogs(updatedBlogs);
}

  return (
    <BrowserRouter>
      <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />

            <h1>My Blog Website</h1>

      

      <button
  onClick={() => setDarkMode(!darkMode)}
  style={{
    position: "fixed",
    top: "15px",
    right: "15px",
    zIndex: 1000
  }}
>
  {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
</button>


      <Routes>

        <Route
  path="/admin"
  element={<AdminLogin setIsAdmin={setIsAdmin} />}
/>

        <Route
  path="/"
  element={<Home blogs={blogs} deleteBlog={deleteBlog} />}
/>

        <Route path="/about" element={<About />} />
        <Route path="/blog/:id" element={<BlogDetail blogs={blogs} />} />
        <Route
  path="/add"
  element={
    isAdmin ? <AddBlog addNewBlog={addNewBlog} /> : <AdminLogin setIsAdmin={setIsAdmin} />
  }
/>

        <Route path="/edit/:id"
  element={
    isAdmin ? (
      <EditBlog blogs={blogs} updateBlog={updateBlog} />
    ) : (
      <AdminLogin setIsAdmin={setIsAdmin} />
    )
  }
/>
<Route
  path="/"
  element={<Home blogs={blogs} deleteBlog={deleteBlog} isAdmin={isAdmin} />}
/>
<Route
  path="/change-password"
  element={
    isAdmin ? <ChangePassword /> : <AdminLogin setIsAdmin={setIsAdmin} />
  }
/>




      </Routes>
    <Footer />

    </BrowserRouter>
  );
}



export default App;



