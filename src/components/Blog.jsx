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
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique..."
    },
    {
      id: 2,
      title: "Exploring new ways of decorating",
      date: "03 Aug 2022",
      author: "Admin",
      category: "Handmade",
      image: "https://source.unsplash.com/800x400/?notebook,planning",
      excerpt:
        "Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum. Sed posuere consectetur est at lobortis..."
    },
    {
      id: 3,
      title: "Handmade pieces that took time to make",
      date: "03 Aug 2022",
      author: "Admin",
      category: "Crafts",
      image: "https://source.unsplash.com/800x400/?workspace,coffee",
      excerpt:
        "Donec id elit non mi porta gravida at eget metus. Praesent commodo cursus magna, vel scelerisque nisl consectetur..."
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
