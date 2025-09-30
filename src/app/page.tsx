// app/page.tsx
"use client";

import { useEffect, useState } from "react";

type Post = {
  id: string;
  author: string;
  avatarText: string;
  content: string;
  time: number;
  likes: number;
  liked?: boolean;
  comments?: string[];
};

const STORAGE_KEY = "aa_social_posts_v1";

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export default function SocialPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [suggested] = useState([
    { name: "Sara", handle: "@sara" },
    { name: "Bilal", handle: "@bilal" },
    { name: "Zara", handle: "@zara" },
  ]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setPosts(JSON.parse(raw));
      else {
        // seed with two example posts
        const seed: Post[] = [
          {
            id: uid(),
            author: "System",
            avatarText: "AA",
            content: "Welcome to Ali Ahmad Social — post something interesting!",
            time: Date.now() - 1000 * 60 * 60,
            likes: 3,
            comments: ["Nice!", "Welcome!"],
          },
          {
            id: uid(),
            author: "Lara",
            avatarText: "L",
            content: "Sharing a quick thought: keep learning and build daily.",
            time: Date.now() - 1000 * 60 * 5,
            likes: 5,
            comments: [],
          },
        ];
        setPosts(seed);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {}
  }, [posts]);

  function createPost() {
    if (!text.trim()) return;
    const p: Post = {
      id: uid(),
      author: "Ali Ahmad",
      avatarText: "AA",
      content: text.trim(),
      time: Date.now(),
      likes: 0,
      comments: [],
    };
    setPosts((s) => [p, ...s]);
    setText("");
  }

  function toggleLike(id: string) {
    setPosts((s) =>
      s.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  }

  function addComment(id: string, comment: string) {
    if (!comment.trim()) return;
    setPosts((s) =>
      s.map((p) => (p.id === id ? { ...p, comments: [...(p.comments || []), comment.trim()] } : p))
    );
  }

  const filtered = posts.filter(
    (p) =>
      p.content.toLowerCase().includes(query.toLowerCase()) ||
      p.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="container">
      {/* navbar */}
      <div className="nav">
        <div className="brand">
          <div className="logo">AA</div>
          <div>
            <div style={{ fontWeight: 800 }}>Ali Ahmad Social</div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>Connect • Share • Learn</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, marginLeft: 16 }}>
          <div className="search">
            <input placeholder="Search posts or people..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn ghost" onClick={() => { setQuery(""); }}>Clear</button>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>Ali Ahmad</div>
              <div style={{ width: 38, height: 38, borderRadius: 8, background: "linear-gradient(90deg,var(--accent),var(--accent-2))", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#001" }}>
                AA
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* grid */}
      <div className="grid" style={{ marginTop: 12 }}>
        {/* left sidebar */}
        <aside className="card">
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
            <div className="avatar" style={{ width: 56, height: 56, borderRadius: 10, fontWeight: 800, color: "#001" }}>AA</div>
            <div>
              <div style={{ fontWeight: 800 }}>Ali Ahmad</div>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>AI Student • Web Dev</div>
            </div>
          </div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 14 }}>
            Quick links
            <ul style={{ marginTop: 8, listStyle: "none", paddingLeft: 0 }}>
              <li style={{ padding: "6px 0" }}>• Profile</li>
              <li style={{ padding: "6px 0" }}>• My Posts</li>
              <li style={{ padding: "6px 0" }}>• Saved</li>
            </ul>
          </div>
        </aside>

        {/* center feed */}
        <section>
          <div className="card" style={{ marginBottom: 12 }}>
            <div className="create">
              <div className="avatar">AA</div>
              <div className="post-input">
                <textarea placeholder="What's happening?" value={text} onChange={(e) => setText(e.target.value)} />
                <div className="row-actions">
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn ghost" onClick={() => { setText(""); }}>Clear</button>
                    <button className="btn" onClick={createPost}>Post</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* posts */}
          <div>
            {filtered.length === 0 && <div className="card" style={{ textAlign: "center" }}>No posts found</div>}
            {filtered.map((p) => (
              <article key={p.id} className="post">
                <div className="meta">
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div className="small-avatar">{p.avatarText}</div>
                    <div>
                      <div style={{ fontWeight: 800 }}>{p.author}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>{new Date(p.time).toLocaleString()}</div>
                    </div>
                  </div>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>{p.likes} ♥</div>
                </div>

                <div className="content">{p.content}</div>

                <div className="actions">
                  <div
                    className={`action-btn ${p.liked ? "liked" : ""}`}
                    onClick={() => toggleLike(p.id)}
                    role="button"
                    tabIndex={0}
                  >
                    {p.liked ? "Liked" : "Like"}
                  </div>

                  <CommentBox post={p} onAdd={(c) => addComment(p.id, c)} />
                  <div style={{ color: "var(--muted)" }}>{(p.comments || []).length} comments</div>
                </div>

                {/* comments list */}
                {(p.comments || []).length > 0 && (
                  <div style={{ marginTop: 10 }}>
                    {(p.comments || []).map((c, i) => (
                      <div key={i} style={{ padding: "6px 8px", borderRadius: 8, background: "rgba(255,255,255,0.02)", marginBottom: 6 }}>
                        <strong style={{ marginRight: 8 }}>You:</strong> {c}
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* right sidebar */}
        <aside>
          <div className="card" style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 800, marginBottom: 8 }}>Who to follow</div>
            {suggested.map((s) => (
              <div key={s.handle} className="list-item">
                <div className="small-avatar">{s.name.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800 }}>{s.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>{s.handle}</div>
                </div>
                <button className="follow-btn">Follow</button>
              </div>
            ))}
          </div>

          <div className="card">
            <div style={{ fontWeight: 800, marginBottom: 8 }}>Trends</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ color: "var(--muted)" }}>#AI</div>
              <div style={{ color: "var(--muted)" }}>#WebDev</div>
              <div style={{ color: "var(--muted)" }}>#NextJS</div>
            </div>
          </div>
        </aside>
      </div>

      <div className="footer">Built by Ali Ahmad • Demo social UI (no backend)</div>
    </main>
  );
}

/* Small inline component for comment box to keep file single */
function CommentBox({ post, onAdd }: { post: Post; onAdd: (c: string) => void }) {
  const [val, setVal] = useState("");
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <input
        placeholder="Add comment"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px solid rgba(255,255,255,0.03)",
          background: "rgba(0,0,0,0.25)",
          color: "var(--text)",
          fontSize: 13,
        }}
      />
      <button
        onClick={() => {
          if (!val.trim()) return;
          onAdd(val);
          setVal("");
        }}
        className="btn ghost"
        style={{ padding: "6px 10px" }}
      >
        Reply
      </button>
    </div>
  );
}
