export interface Artigo {
  _id: string;
  title: string;
  author: string;
  content: string;
  date: string;
  slug: string;
  coverImage?: string;
}

const API_URL ="https://crudcrud.com/api/0f3af287ebf1452ea4c28a385a13bc1a/artigos";

export async function fetchArtigos(): Promise<Artigo[]> {
  try {
    const res = await fetch(API_URL, {
      cache: "no-store",
      next: { revalidate: 0 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchArtigo(slug: string): Promise<Artigo | null> {
  try {
    const artigos = await fetchArtigos();
    return artigos.find((a) => a.slug === slug) || null;
  } catch {
    return null;
  }
}

export interface NovoArtigoInput {
  title: string;
  author: string;
  content: string;
  coverImage?: string;
}

export async function addArtigo(input: NovoArtigoInput): Promise<Artigo | null> {
  const payload = {
    title: input.title,
    author: input.author,
    content: input.content,
    date: new Date().toISOString(),
    slug: input.title.toLowerCase().trim().replace(/\s+/g, "-"),
    coverImage: input.coverImage || undefined,
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const created = await res.json();
    return created as Artigo;
  } catch {
    return null;
  }
}
