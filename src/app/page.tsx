"use client";

import { useEffect, useState } from "react";
import ArticleCard from "../components/ArticleCard";
import type { Artigo } from "../lib/api";
import { fetchArtigos, addArtigo } from "../lib/api";
import styles from "./page.module.css";

export default function HomePage() {
  const [artigos, setArtigos] = useState<Artigo[]>([]);
  const [showPostBox, setShowPostBox] = useState(false);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");

  useEffect(() => {
    (async () => {
      const list = await fetchArtigos();
      setArtigos(list);
    })();
  }, []);

  const isValidUrl = (url: string) => {
    try {
      const u = new URL(url);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  };

  const sanitizeUrl = (value: string) => {
    return value.trim().replace(/^['"]|['"]$/g, "").replace(/\)+$/, "");
  };

  const handlePostar = async () => {
    if (!title || !author || !content) {
      alert("Preencha todos os campos!");
      return;
    }

    const created = await addArtigo({
      title,
      author,
      content,
      coverImage: (() => {
        const cleaned = sanitizeUrl(coverImage);
        return cleaned && isValidUrl(cleaned) ? cleaned : undefined;
      })(),
    });

    if (!created) {
      alert("Falha ao postar.");
      return;
    }

    setArtigos([created, ...artigos]);
    setTitle("");
    setAuthor("");
    setContent("");
    setCoverImage("");
    setShowPostBox(false);
  };

  return (
    <main className={styles.main}>
      <div className={styles.storiesWrapper}>
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div key={s} className={styles.storyItem}>
            <div className={styles.storyCircle}></div>
            <span className={styles.storyLabel}>Story {s}</span>
          </div>
        ))}
      </div>
      <div className={styles.feedGrid}>
        {artigos.map((a) => (
          <ArticleCard key={a._id} article={a} />
        ))}
      </div>
      <button className={styles.fab} onClick={() => setShowPostBox(true)}>+</button>
      {showPostBox && (
        <div className={styles.modalOverlay} onClick={() => setShowPostBox(false)}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Criar Post</h3>

            <input
              type="text"
              placeholder="Título"
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Autor"
              className={styles.input}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            <input
              type="text"
              placeholder="URL da Imagem"
              className={styles.input}
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
            />

            <textarea
              placeholder="Conteúdo..."
              className={styles.textarea}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <button className={styles.postButton} onClick={handlePostar}>
              Postar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}


