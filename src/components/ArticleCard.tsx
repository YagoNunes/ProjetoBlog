"use client";

import { useState, useMemo } from "react";
import { Artigo } from "../lib/api";
import styles from "./ArticleCard.module.css";
import Image from "next/image";

interface Props {
  article: Artigo;
}

export default function ArticleCard({ article }: Props) {
  const [liked, setLiked] = useState(false);
  const hashString = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  };
  const initialLikes = useMemo(() => (hashString(article._id) % 200) + 20, [article._id]);
  const [likes, setLikes] = useState(initialLikes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes((prev) => prev + (liked ? -1 : 1));
  };

  const avatarIndex = useMemo(() => (hashString(article.author + article._id) % 50) + 1, [article.author, article._id]);
  const avatarUrl = `https://i.pravatar.cc/150?img=${avatarIndex}`;

  const preview =
    article.content.length > 120
      ? article.content.substring(0, 120) + "..."
      : article.content;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.userInfo}>
          <Image src={avatarUrl} alt="autor" width={40} height={40} className={styles.avatar} />
          <div>
            <span className={styles.author}>{article.author}</span>
            <span className={styles.date}>
              {new Date(article.date).toLocaleDateString("pt-BR")}
            </span>
          </div>
        </div>

        <button className={styles.moreBtn}>⋯</button>
      </div>

      {article.coverImage && (() => {
        const sanitize = (v: string) => v.trim().replace(/^['\"]|['\"]$/g, "").replace(/\)+$/, "");
        const src = sanitize(article.coverImage);
        try {
          const u = new URL(src);
          const allowed = [
            "via.placeholder.com",
            "i.pravatar.cc",
            "encrypted-tbn0.gstatic.com",
          ];
          if (allowed.includes(u.hostname)) {
            return (
              <div className={styles.imageWrapper}>
                <Image src={src} alt={article.title} fill className={styles.image} />
              </div>
            );
          }
        } catch {}
        return (
          <div className={styles.imageWrapper}>
            <img src={src} alt={article.title} className={styles.image} />
          </div>
        );
      })()}

      <div className={styles.actions}>
        <div className={styles.leftActions}>
          <button
            onClick={handleLike}
            className={`${styles.actionBtn} ${liked ? styles.liked : ""}`}
          >
            ❤️
          </button>

          <button className={styles.actionBtn}>💬</button>
          <button className={styles.actionBtn}>↗️</button>
        </div>

        <button className={styles.actionBtn}>🔖</button>
      </div>

      <p className={styles.likes}>{likes} curtidas</p>

      <div className={styles.description}>
        <span className={styles.descAuthor}>{article.author}</span>{" "}
        <span className={styles.text}>{preview}</span>

        <a href={`/artigos/${article.slug}`} className={styles.readMore}>
          Ler mais
        </a>
      </div>
    </div>
  );
}
