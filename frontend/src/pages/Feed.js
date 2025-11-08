import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import Post from '../components/Post';
import CreatePost from '../components/CreatePost';
import './Feed.css';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const { token, logout, user } = useContext(AuthContext);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/posts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleLike = async (postId) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/posts/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPosts(posts.map(post => post._id === postId ? res.data : post));
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (postId, text) => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/posts/${postId}/comment`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPosts(posts.map(post => post._id === postId ? res.data : post));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="feed-wrapper">
      {/* Header */}
      <div className="feed-header-sticky">
        <div className="feed-header-content">
          <h1 className="feed-title">Social Feed</h1>
          <div className="feed-header-right">
            <span className="feed-username">
              <strong>{user?.username}</strong>
            </span>
            <button onClick={logout} className="feed-logout-btn">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Feed */}
      <div className="feed-main">
        <CreatePost onPostCreated={handlePostCreated} />

        <div>
          {posts.length === 0 ? (
            <div className="feed-empty-state">
              <div className="feed-empty-icon-wrapper">
                <svg className="feed-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="feed-empty-text">No posts yet. Share your first moment!</p>
            </div>
          ) : (
            posts.map(post => (
              <Post
                key={post._id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Feed;