import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Home.css";
import Layout from "../components/Layout"; // مسار حسب مكان الصفحة


export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPosts();
  }, []);

  return (
    <Layout>
      <div className="home-container">
        <h1>Welcome to My Blog</h1>
        <div className="post-card">
        </div>
      </div>
    </Layout>
  );
}
