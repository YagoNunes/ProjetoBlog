import { fetchArtigo, Artigo } from "../../../lib/api";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await fetchArtigo(slug).catch(() => null);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "O artigo solicitado não existe ou foi removido.",
    };
  }

  return {
    title: artigo.title,
    description: artigo.content.substring(0, 160),
    openGraph: {
      title: artigo.title,
      description: artigo.content.substring(0, 160),
      images: artigo.coverImage ? [artigo.coverImage] : [],
    },
  };
}

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params;
  const artigo = await fetchArtigo(slug).catch(() => null);

  if (!artigo) {
    return (
      <main className={styles.main}>
        <h1 className={styles.title}>Artigo não encontrado</h1>
        <p className={styles.meta}>
          O artigo solicitado não existe ou está temporariamente indisponível.
        </p>

        <Link href="/" className={styles.backButton}>
          ← Voltar ao início
        </Link>
      </main>
    );
  }

  const isAllowedHost = (url: string) => {
    try {
      const u = new URL(url);
      return u.hostname === "via.placeholder.com";
    } catch {
      return false;
    }
  };

  return (
    <main className={styles.main}>
      <header className={styles.topBar}>
        <Link href="/" className={styles.backIcon}>←</Link>
        <span className={styles.topTitle}>Artigo</span>
        <div className={styles.placeholder}></div>
      </header>

      {artigo.coverImage && (
        <div className={styles.imageWrapper}>
          {isAllowedHost(artigo.coverImage) ? (
            <Image
              src={artigo.coverImage}
              alt={artigo.title}
              width={1200}
              height={600}
              className={styles.image}
              priority
            />
          ) : (
            <img
              src={artigo.coverImage}
              alt={artigo.title}
              className={styles.image}
            />
          )}
        </div>
      )}

      <h1 className={styles.title}>{artigo.title}</h1>

      <p className={styles.meta}>
        por <strong>{artigo.author}</strong> —{" "}
        {new Date(artigo.date).toLocaleDateString("pt-BR")}
      </p>

      <article className={styles.content}>{artigo.content}</article>

      <Link href="/" className={styles.fabBack}>
        ⟵
      </Link>
    </main>
  );
}
