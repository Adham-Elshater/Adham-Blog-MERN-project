import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import { AuthContext } from "../context/AuthContext";
import "./EditPost.css";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/posts/${id}`)
      .then(res => {
        const post = res.data;
        if (user.id !== post.author._id && user.role !== "admin") {
          navigate("/home"); // لو مش صاحب البوست يرجع للهوم
        } else {
          setTitle(post.title);
          setContent(post.content);
        }
      })
      .catch(err => console.log(err));
  }, [id, user, navigate]);

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/posts/${id}`, { title, content }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      navigate(`/post/${id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <Layout>
      <div className="container">
        <h1>Edit Post</h1>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleEdit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button type="submit">Save Changes</button>
        </form>
      </div>
    </Layout>
  );
}
