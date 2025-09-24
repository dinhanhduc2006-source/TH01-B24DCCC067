import React, { useState } from "react";

function Post({ text }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        margin: "10px 0",
        padding: "10px",
      }}
    >
      <p>{text}</p>
      <button onClick={() => setLikes(likes + 1)}>Like {likes}</button>
      <button onClick={() => setDislikes(dislikes + 1)}>Dislike {dislikes}</button>
    </div>
  );
}

export default function LikeDislikeApp() {
  const posts = [
    "Học ReactJS có khó không?",
    "Props và State là gì?",
    "Lập trình web có vui không?",
  ];

  return (
    <div>
      <h3>Bài 4</h3>
      {posts.map((p, i) => (
        <Post key={i} text={p} />
      ))}
    </div>
  );
}
