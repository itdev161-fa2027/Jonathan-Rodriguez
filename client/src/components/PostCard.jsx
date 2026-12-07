
import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };

    return new Date(dateString).toLocaleDateString(
      undefined,
      options
    );
  };

  // Remove Markdown formatting for a cleaner preview.
  const getPlainText = (text) => {
    return text
      .replace(/```[\s\S]*?```/g, ' [code] ')
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/^\s*>\s?/gm, '')
      .replace(/^\s*[-*+]\s+/gm, '')
      .replace(/^\s*\d+\.\s+/gm, '')
      .replace(/(\*\*|__)(.*?)\1/g, '$2')
      .replace(/(\*|_)(.*?)\1/g, '$2')
      .replace(/~~(.*?)~~/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const preview = getPlainText(post.body || '');

  return (
    <div className="post-card">
      <Link to={`/posts/${post._id}`} className="post-card-link">
        <h2>{post.title}</h2>

        <div className="post-meta">
          <span className="post-author">
            By {post.user?.name || 'Unknown'}
          </span>

          <span className="post-date">
            {formatDate(post.createDate)}
          </span>
        </div>

        <span className="category-label">
          {post.category || 'Other'}
        </span>

        <p className="post-preview">
          {preview.substring(0, 150)}
          {preview.length > 150 ? '...' : ''}
        </p>

        <span className="read-more">
          Read more {'\u2192'}
        </span>
      </Link>
    </div>
  );
};

export default PostCard;
