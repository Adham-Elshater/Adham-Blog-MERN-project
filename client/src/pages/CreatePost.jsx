import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout"; // مسار حسب مكان الصفحة
    

export default function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const createPost = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You are not logged in. Please log in first.");
      return;
    }
    try {
      await axios.post(
        "http://localhost:5000/api/posts",
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <Layout>
      <div className="create-container">
        <h1>Create a New Post</h1>
        <form>
          <input type="text" placeholder="Title" />
          <textarea placeholder="Content"></textarea>
          <button>Create</button>
        </form>
      </div>
    </Layout>
  );
}
