import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "./Posts.css"; // تصميم مشابه للـ login page

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <Layout>
      <div className="container">
        <h1>All Posts</h1>
        {posts.length === 0 && <p>No posts available</p>}
        {posts.map(post => (
          <div key={post._id} className="post-card">
            <h2>{post.title}</h2>
            <p>{post.content.slice(0, 100)}...</p>
            <button onClick={() => navigate(`/post/${post._id}`)}>View</button>
          </div>
        ))}
      </div>
    </Layout>
  );
}
