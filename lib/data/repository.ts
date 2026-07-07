import {
  seedContacts,
  seedNewsletters,
  seedProducts,
  seedSiteContent,
} from "./seed";
import type {
  ContactMessage,
  Newsletter,
  Product,
  ProductFilters,
  ProductInput,
  SiteContent,
} from "./types";
import {
  deleteSupabaseProduct,
  getSupabaseContactMessages,
  getSupabaseNewsletters,
  getSupabaseProductBySlug,
  getSupabaseProducts,
  getSupabaseSiteContent,
  isSupabaseConfigured,
  saveSupabaseContactMessage,
  saveSupabaseNewsletter,
  saveSupabaseProduct,
  updateSupabaseSiteContent,
} from "./supabase";

type Store = {
  products: Product[];
  siteContent: SiteContent;
  newsletters: Newsletter[];
  contacts: ContactMessage[];
};

const STORAGE_KEY = "forma-demo-store-v1";

const clone = <T>(value: T): T =>
  typeof structuredClone === "function"
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value));

const createSeedStore = (): Store => ({
  products: clone(seedProducts),
  siteContent: clone(seedSiteContent),
  newsletters: clone(seedNewsletters),
  contacts: clone(seedContacts),
});

let store: Store = createSeedStore();

const canUseStorage = () => typeof window !== "undefined" && Boolean(window.localStorage);

const readStore = () => {
  if (!canUseStorage()) {
    return;
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return;
  }

  try {
    store = JSON.parse(saved) as Store;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
  }
};

const writeStore = () => {
  if (canUseStorage()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }
};

const createId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const initializeLocalStore = async () => {
  readStore();
  writeStore();
  return clone(store);
};

export const resetLocalStore = async () => {
  store = createSeedStore();
  writeStore();
  return clone(store);
};

const getLocalProducts = (filters: ProductFilters = {}) => {
  readStore();

  return clone(
    store.products.filter((product) => {
      const genderMatch =
        !filters.gender || filters.gender === "All" || product.gender === filters.gender;
      const categoryMatch =
        !filters.category ||
        filters.category === "All" ||
        product.category === filters.category;

      return genderMatch && categoryMatch;
    }),
  );
};

export const getProducts = async (filters: ProductFilters = {}) => {
  if (isSupabaseConfigured()) {
    const supabaseProducts = await getSupabaseProducts(filters);
    if (supabaseProducts) return supabaseProducts;
  }

  return getLocalProducts(filters);
};

export const getFeaturedProducts = async () =>
  (await getProducts()).filter((product) => product.featured).slice(0, 8);

export const getProductBySlug = async (slug: string) => {
  if (isSupabaseConfigured()) {
    const supabaseProduct = await getSupabaseProductBySlug(slug);
    if (supabaseProduct !== null) return supabaseProduct;
  }

  readStore();
  const product = store.products.find((item) => item.slug === slug);
  return product ? clone(product) : undefined;
};

export const saveProduct = async (input: ProductInput) => {
  if (isSupabaseConfigured()) {
    const supabaseProduct = await saveSupabaseProduct(input);
    if (supabaseProduct) return supabaseProduct;
  }

  readStore();

  const product: Product = {
    ...input,
    id: input.id ?? createId("prod"),
    createdAt: input.createdAt ?? new Date().toISOString(),
  };

  const existingIndex = store.products.findIndex((item) => item.id === product.id);
  if (existingIndex >= 0) {
    store.products[existingIndex] = product;
  } else {
    store.products = [product, ...store.products];
  }

  writeStore();
  return clone(product);
};

export const deleteProduct = async (id: string) => {
  if (isSupabaseConfigured() && (await deleteSupabaseProduct(id))) {
    return;
  }

  readStore();
  store.products = store.products.filter((product) => product.id !== id);
  writeStore();
};

export const getSiteContent = async () => {
  if (isSupabaseConfigured()) {
    const supabaseContent = await getSupabaseSiteContent();
    if (supabaseContent) return supabaseContent;
  }

  readStore();
  return clone(store.siteContent);
};

export const updateSiteContent = async (content: Partial<SiteContent>) => {
  readStore();
  const nextContent = {
    ...store.siteContent,
    ...content,
  };

  if (isSupabaseConfigured()) {
    const supabaseContent = await updateSupabaseSiteContent(nextContent);
    if (supabaseContent) return supabaseContent;
  }

  store.siteContent = nextContent;
  writeStore();
  return clone(store.siteContent);
};

export const getNewsletters = async () => {
  if (isSupabaseConfigured()) {
    const supabaseNewsletters = await getSupabaseNewsletters();
    if (supabaseNewsletters) return supabaseNewsletters;
  }

  readStore();
  return clone(store.newsletters);
};

export const saveNewsletter = async (email: string) => {
  if (isSupabaseConfigured()) {
    const supabaseNewsletter = await saveSupabaseNewsletter(email);
    if (supabaseNewsletter) return supabaseNewsletter;
  }

  readStore();
  const newsletter: Newsletter = {
    id: createId("newsletter"),
    email: email.trim().toLowerCase(),
    createdAt: new Date().toISOString(),
  };

  store.newsletters = [newsletter, ...store.newsletters];
  writeStore();
  return clone(newsletter);
};

export const getContactMessages = async () => {
  if (isSupabaseConfigured()) {
    const supabaseContacts = await getSupabaseContactMessages();
    if (supabaseContacts) return supabaseContacts;
  }

  readStore();
  return clone(store.contacts);
};

export const saveContactMessage = async (
  input: Pick<ContactMessage, "name" | "email" | "message">,
) => {
  if (isSupabaseConfigured()) {
    const supabaseContact = await saveSupabaseContactMessage(input);
    if (supabaseContact) return supabaseContact;
  }

  readStore();
  const contact: ContactMessage = {
    id: createId("contact"),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  store.contacts = [contact, ...store.contacts];
  writeStore();
  return clone(contact);
};
