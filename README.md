# Jonathan-Rodriguez bleh bleh bleh
La Le Lu Li lo

# Final Project Enhancement ooo

## Enhancements Implemented

- **Markdown Support:** Markdown formatting was added to blog posts, allowing users to create formatted content using headings, bold text, italics, lists, links, and code blocks.
- **Post Categories:** Added categories to blog posts, allowing users to organize posts and filter them by category.

## Video Demonstration

(https://drive.google.com/file/d/1w4SMQWfQlnX5z27EPPZbQi4j_yM0eS1M/view?usp=sharing)

## Features Added

- Users can write blog posts using Markdown formatting.
- Users can preview Markdown formatting before publishing or updating a post.
- Individual blog posts display formatted Markdown content.
- Post previews display readable content.
- Users can assign categories to their blog posts.
- Categories are displayed alongside blog posts.
- Users can filter posts by category or view all posts.
- Existing features, including user authentication, creating posts, editing posts, and deleting posts, remain available.

## Technical Implementation

- Updated `Post.js` to support post categories using a predefined list of categories.
- Updated `server.js` to handle category validation, saving, and filtering through the API.
- Updated `api.js` to support category filtering when retrieving posts.
- Updated `Home.jsx` to display category filters and organize posts.
- Updated `PostForm.jsx` to include category selection and Markdown previews.
- Updated `PostCard.jsx` to display post categories and readable previews.
- Updated `PostDetail.jsx` to render formatted Markdown when viewing individual posts.
- Updated related CSS files to style Markdown content, previews, and category displays.
- Markdown content is stored as regular text in the database and formatted when displayed.
- Category information is saved with each post and handled by the backend API.

## New Dependencies

- `react-markdown` - Used to render Markdown content as formatted HTML elements in React.
- `remark-gfm` - Adds GitHub Flavored Markdown support, including additional formatting features such as tables, strikethrough, and task lists.

## Setup Instructions

1. Install the back-end dependencies in the project root:

   `npm install`

2. Install the front-end dependencies:

   `cd client`

   `npm install`

3. Create a `.env` file in the project root with the following variables:

   - `MONGO_URI` - Your MongoDB connection string.
   - `JWT_SECRET` - A secret key used for authentication.

4. Start the back end from the project root:

   `npm run server`

5. Open a second terminal and navigate to the client folder:

   `cd client`

6. Start the front end:

   `npm run dev`

7. Open the local development URL provided by Vite in your browser.