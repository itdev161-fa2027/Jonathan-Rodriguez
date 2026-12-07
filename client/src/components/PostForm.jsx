import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './PostForm.css';

const PostForm = ({
  mode,
  initialData,
  onSubmit,
  onCancel,
  loading,
}) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    body: initialData?.body || '',
    category: initialData?.category || 'Other',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData({
      title: initialData?.title || '',
      body: initialData?.body || '',
      category: initialData?.category || 'Other',
    });
    setErrors({});
  }, [initialData]);

  const { title, body, category } = formData;

  const onChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => {
      if (!prev[name]) return prev;
      return {
        ...prev,
        [name]: '',
      };
    });
  };

  const validateForm = () => {
    const newErrors = {};
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle) {
      newErrors.title = 'Title is required';
    } else if (trimmedTitle.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!trimmedBody) {
      newErrors.body = 'Body is required';
    } else if (trimmedBody.length < 10) {
      newErrors.body = 'Body must be at least 10 characters';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    await onSubmit(
      title.trim(),
      body.trim(),
      category
    );
  };

  const markdownBody = body.replace(
    /<\/?[a-z][^>]*>/gi,
    (tag) => tag.replace(/</g, '&lt;').replace(/>/g, '&gt;')
  );

  return (
    <div className="post-form">
      <h2>
        {mode === 'create' ? 'Create New Post' : 'Edit Post'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>

          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={onChange}
            placeholder="Enter post title"
            className={errors.title ? 'input-error' : ''}
            disabled={loading}
          />

          {errors.title && (
            <span className="field-error">{errors.title}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>

          <select
            id="category"
            name="category"
            value={category}
            onChange={onChange}
            disabled={loading}
          >
            <option value="Technology">Technology</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Tutorial">Tutorial</option>
            <option value="News">News</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="body">Body (Markdown supported)</label>

          <textarea
            id="body"
            name="body"
            value={body}
            onChange={onChange}
            placeholder="Write your post content here..."
            rows={12}
            className={errors.body ? 'input-error' : ''}
            disabled={loading}
          />

          {errors.body && (
            <span className="field-error">{errors.body}</span>
          )}
        </div>

        <div className="markdown-preview">
          <h3>Markdown Preview</h3>

          <div className="markdown-content">
            {body.trim() ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {markdownBody}
              </ReactMarkdown>
            ) : (
              <p>Your formatted post will appear here.</p>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading
              ? mode === 'create'
                ? 'Creating...'
                : 'Saving...'
              : mode === 'create'
                ? 'Create Post'
                : 'Save Changes'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="cancel-button"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;