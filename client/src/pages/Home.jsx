import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';


const Home = () => {
const [posts, setPosts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [category, setCategory] = useState('All');

const { user } = useContext(AuthContext);

useEffect(() => {
const fetchPosts = async () => {
try {
setLoading(true);

const data = await getPosts(category);

setPosts(data);
setError(null);
} catch (err) {
setError(
'Failed to load posts. Make sure the backend server is running.'
);

console.error(err);
} finally {
setLoading(false);
}
};

fetchPosts();
}, [category]);

return (
<div className="container">
<div className="home-header">
<h1>Recent Posts</h1>

{user ? (
<Link to="/posts/create" className="create-post-button">
Create New Post
</Link>
) : (
<p className="auth-message">
<Link to="/login">Login</Link> or{' '}
<Link to="/register">register</Link> to create posts.
</p>
)}
</div>

<div className="category-filter">
<label htmlFor="category-filter">
Filter by Category:
</label>

<select
id="category-filter"
value={category}
onChange={(e) => setCategory(e.target.value)}
>
<option value="All">All Categories</option>
<option value="Technology">Technology</option>
<option value="Lifestyle">Lifestyle</option>
<option value="Tutorial">Tutorial</option>
<option value="News">News</option>
<option value="Other">Other</option>
</select>
</div>

{error ? (
<div className="error">{error}</div>
) : loading ? (
<div className="loading">Loading posts...</div>
) : posts.length === 0 ? (
<div className="no-posts">
<p>No posts found in this category.</p>
</div>
) : (
<div className="posts-list">
{posts.map((post) => (
<PostCard key={post._id} post={post} />
))}
</div>
)}
</div>
);
};

export default Home;