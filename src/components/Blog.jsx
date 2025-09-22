import React from "react";
import "./Blog.css";

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "Going all-in with millennial design",
      date: "03 Aug 2022",
      author: "Admin",
      category: "Wood",
      image: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique, literature and architecture are obvious examples. Furniture and interior design are, in lots of ways, just as indicative of the culture of the time. Technology, fashions and available materials all influenced the way we decorated our home and what we put in it."
    },
    {
      id: 2,
      title: "Exploring new ways of decorating",
      date: "03 Aug 2022",
      author: "Admin",
      category: "Handmade",
      image: "https://cdn1.matadornetwork.com/blogs/1/2013/04/Handwriting-close-up-of-hands-writing-with-pen-and-paper-1200x853.jpg",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique, literature and architecture are obvious examples. Furniture and interior design are, in lots of ways, just as indicative of the culture of the time. Technology, fashions and available materials all influenced the way we decorated our home and what we put in it."
    },
    {
      id: 3,
      title: "Handmade pieces that took time to make",
      date: "03 Aug 2022",
      author: "Admin",
      category: "Crafts",
      image: "https://i.pinimg.com/originals/5c/b5/34/5cb5344bd3af65f75fd3da0aaf67df58.jpg",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique, literature and architecture are obvious examples. Furniture and interior design are, in lots of ways, just as indicative of the culture of the time. Technology, fashions and available materials all influenced the way we decorated our home and what we put in it."
    },
  ];

  const recentPosts = posts.map((post) => ({
    title: post.title,
    image: post.image,
  }));

  return (
    <div className="blog-page">
      {/* Hero Banner */}
      <div className="blog-hero">
        <h1>Blog</h1>
        <p>Home &gt; Blog</p>
      </div>

      <div className="blog-container">
        {/* Left Side - Blog Posts */}
        <div className="blog-posts">
          {posts.map((post) => (
            <div key={post.id} className="blog-card">
              <img src={post.image} alt={post.title} />
              <div className="blog-meta">
                <span>👤 {post.author}</span>
                <span>📅 {post.date}</span>
                <span>🏷 {post.category}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <a href="#">Read more</a>
            </div>
          ))}
        </div>

        {/* Right Side - Sidebar */}
        <aside className="blog-sidebar">
          {/* Search */}
          <div className="sidebar-section">
            <input type="text" placeholder="Search..." />
          </div>

          {/* Categories */}
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul>
              <li>Crafts (2)</li>
              <li>Design (3)</li>
              <li>Handmade (7)</li>
              <li>Interior (3)</li>
              <li>Wood (4)</li>
            </ul>
          </div>

          {/* Recent Posts */}
          <div className="sidebar-section">
            <h3>Recent Posts</h3>
            {recentPosts.map((post, idx) => (
              <div key={idx} className="recent-post">
                <img src={post.image} alt={post.title} />
                <p>{post.title}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
