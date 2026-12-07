import React from 'react';
import './Blog.css';  // Importing the external CSS file

const Blog = () => {
  // Static details for the blog post
  const title = "10 Tips for Effective Time Management";
  const author = "Abhishek Bhise";
  const description = "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
  const image = "https://via.placeholder.com/150";

  // Inline styles for specific elements
  const containerStyle = {
    border: '2px solid #ddd',
    padding: '20px',
    borderRadius: '8px',
    maxWidth: '600px',
    margin: '20px auto',
    backgroundColor: '#f9f9f9',
  };

  const titleStyle = {
    fontSize: '24px',
    color: '#333',
    fontWeight: 'bold',
    marginBottom: '10px',
  };

  const authorStyle = {
    fontSize: '16px',
    color: '#555',
    fontStyle: 'italic',
    marginBottom: '10px',
  };

  const descriptionStyle = {
    fontSize: '16px',
    color: '#444',
    lineHeight: '1.6',
  };

  return (
    <div style={containerStyle}>
      <img src={image} alt="Blog thumbnail" className="blog-image" />
      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>By {author}</p>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
};

export default Blog;
