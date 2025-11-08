import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Post.css';

const Post = ({ post, onLike, onComment }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const { user } = useContext(AuthContext);

  // Fix: Check if user exists and use _id instead of id
  const isLiked = user && post.likes ? post.likes.includes(user._id) : false;

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(post._id, commentText);
    setCommentText('');
  };

  return (
    <div className="post">
      <div className="post-header">
        <div>
          <h3>{post.username}</h3>
          <span className="post-time">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      <p className="post-caption">{post.caption}</p>
      
      <div className="post-stats">
        <span>{post.likes?.length || 0} likes</span>
        <span>{post.comments?.length || 0} comments</span>
      </div>

      <div className="post-actions">
        <button
          onClick={() => onLike(post._id)}
          className={isLiked ? 'action-btn liked' : 'action-btn'}
        >
          {isLiked ? '❤️' : '🤍'} Like
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="action-btn"
        >
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit">Post</button>
          </form>

          <div className="comments-list">
            {post.comments && post.comments.map((comment, index) => (
              <div key={index} className="comment">
                <strong>{comment.username}</strong>
                <p>{comment.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;