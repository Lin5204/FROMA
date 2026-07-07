import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  ContactMessage,
  Newsletter,
  Product,
  ProductFilters,
  ProductInput,
  SiteContent,
} from "./types";

type ProductRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  gender: Product["gender"];
  category: Product["category"];
  colors: string[];
  sizes: string[];
  images: string[];
  featured: boolean;
  created_at: string;
};

type NewsletterRow = {
  id: string;
  email: string;
  created_at: string;
};

type ContactRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

export const isSupabaseConfigured = () => Boolean(supabaseUrl && supabaseAnonKey);

export const getSupabaseClient = () => {
  if (!isSupabaseConfigured()) {
    return null;
  }

  client ??= createClient(supabaseUrl!, supabaseAnonKey!, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return client;
};

const mapProduct = (row: ProductRow): Product => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  description: row.description,
  price: Number(row.price),
  gender: row.gender,
  category: row.category,
  colors: row.colors ?? [],
  sizes: row.sizes ?? [],
  images: row.images ?? [],
  featured: row.featured,
  createdAt: row.created_at,
});

const mapNewsletter = (row: NewsletterRow): Newsletter => ({
  id: row.id,
  email: row.email,
  createdAt: row.created_at,
});

const mapContact = (row: ContactRow): ContactMessage => ({
  id: row.id,
  name: row.name,
  email: row.email,
  message: row.message,
  createdAt: row.created_at,
});

export const getSupabaseProducts = async (filters: ProductFilters = {}) => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  let query = supabase.from("products").select("*").order("created_at", {
    ascending: false,
  });

  if (filters.gender && filters.gender !== "All") {
    query = query.eq("gender", filters.gender);
  }

  if (filters.category && filters.category !== "All") {
    query = query.eq("category", filters.category);
  }

  const { data, error } = await query;
  if (error) {
    console.warn("Supabase products query failed; falling back to local seed.", error.message);
    return null;
  }

  return (data as ProductRow[]).map(mapProduct);
};

export const getSupabaseProductBySlug = async (slug: string) => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.warn("Supabase product query failed; falling back to local seed.", error.message);
    return null;
  }

  return data ? mapProduct(data as ProductRow) : undefined;
};

export const saveSupabaseProduct = async (input: ProductInput) => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const payload = {
    ...(input.id ? { id: input.id } : {}),
    slug: input.slug,
    title: input.title,
    description: input.description,
    price: input.price,
    gender: input.gender,
    category: input.category,
    colors: input.colors,
    sizes: input.sizes,
    images: input.images,
    featured: input.featured,
    ...(input.createdAt ? { created_at: input.createdAt } : {}),
  };

  const { data, error } = await supabase
    .from("products")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    console.warn("Supabase product save failed; falling back to local store.", error.message);
    return null;
  }

  return mapProduct(data as ProductRow);
};

export const deleteSupabaseProduct = async (id: string) => {
  const supabase = getSupabaseClient();
  if (!supabase) return false;

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    console.warn("Supabase product delete failed; falling back to local store.", error.message);
    return false;
  }

  return true;
};

export const getSupabaseSiteContent = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (error) {
    console.warn("Supabase site content query failed; falling back to local seed.", error.message);
    return null;
  }

  return data?.content as SiteContent | undefined;
};

export const updateSupabaseSiteContent = async (content: SiteContent) => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("site_content")
    .upsert({ id: "main", content, updated_at: new Date().toISOString() })
    .select("content")
    .single();

  if (error) {
    console.warn("Supabase site content save failed; falling back to local store.", error.message);
    return null;
  }

  return data.content as SiteContent;
};

export const getSupabaseNewsletters = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("newsletters")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.warn("Supabase newsletter query failed; falling back to local store.", error.message);
    return null;
  }

  return (data as NewsletterRow[]).map(mapNewsletter);
};

export const saveSupabaseNewsletter = async (email: string) => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("newsletters")
    .insert({ email: email.trim().toLowerCase() })
    .select("*")
    .single();

  if (error) {
    console.warn("Supabase newsletter save failed; falling back to local store.", error.message);
    return null;
  }

  return mapNewsletter(data as NewsletterRow);
};

export const getSupabaseContactMessages = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("contacts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.warn("Supabase contact query failed; falling back to local store.", error.message);
    return null;
  }

  return (data as ContactRow[]).map(mapContact);
};

export const saveSupabaseContactMessage = async (
  input: Pick<ContactMessage, "name" | "email" | "message">,
) => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("contacts")
    .insert({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      message: input.message.trim(),
    })
    .select("*")
    .single();

  if (error) {
    console.warn("Supabase contact save failed; falling back to local store.", error.message);
    return null;
  }

  return mapContact(data as ContactRow);
};
