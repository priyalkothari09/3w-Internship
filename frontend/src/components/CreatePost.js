import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './CreatePost.css';

const CreatePost = ({ onPostCreated }) => {
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!caption.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post(
        'http://localhost:5000/api/posts',
        { caption },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onPostCreated(res.data);
      setCaption('');
    } catch (err) {
      console.error(err);
      alert('Failed to create post');
    }
    setLoading(false);
  };

  return (
    <div className="create-post">
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="What's on your mind?"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          rows="3"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !caption.trim()}>
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;