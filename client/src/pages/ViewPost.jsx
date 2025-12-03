import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import { AuthContext } from "../context/AuthContext";
import "./ViewPost.css";

export default function ViewPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/posts/${id}`)
      .then(res => setPost(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!post) return <Layout><p>Loading...</p></Layout>;

  const canEdit = user?.id === post.author._id || user?.role === "admin";

  return (
    <Layout>
      <div className="container">
        <h1>{post.title}</h1>
        <p>{post.content}</p>
        {canEdit && (
          <button onClick={() => navigate(`/edit/${post._id}`)}>Edit</button>
        )}
      </div>
    </Layout>
  );
}
