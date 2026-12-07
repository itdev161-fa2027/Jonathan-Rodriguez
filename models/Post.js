import mongoose from 'mongoose';

export const POST_CATEGORIES = [
  'Technology',
  'Lifestyle',
  'Tutorial',
  'News',
  'Other',
];

const PostSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  body: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: POST_CATEGORIES,
    default: 'Other',
  },
  createDate: {
    type: Date,
    default: Date.now,
  },
});

const Post = mongoose.model('Post', PostSchema);

export default Post;