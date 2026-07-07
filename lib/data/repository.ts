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

export const initializeLocalStore = () => {
  readStore();
  writeStore();
  return clone(store);
};

export const resetLocalStore = () => {
  store = createSeedStore();
  writeStore();
  return clone(store);
};

export const getProducts = (filters: ProductFilters = {}) => {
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

export const getFeaturedProducts = () =>
  getProducts().filter((product) => product.featured).slice(0, 8);

export const getProductBySlug = (slug: string) => {
  readStore();
  const product = store.products.find((item) => item.slug === slug);
  return product ? clone(product) : undefined;
};

export const saveProduct = (input: ProductInput) => {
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

export const deleteProduct = (id: string) => {
  readStore();
  store.products = store.products.filter((product) => product.id !== id);
  writeStore();
};

export const getSiteContent = () => {
  readStore();
  return clone(store.siteContent);
};

export const updateSiteContent = (content: Partial<SiteContent>) => {
  readStore();
  store.siteContent = {
    ...store.siteContent,
    ...content,
  };
  writeStore();
  return clone(store.siteContent);
};

export const getNewsletters = () => {
  readStore();
  return clone(store.newsletters);
};

export const saveNewsletter = (email: string) => {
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

export const getContactMessages = () => {
  readStore();
  return clone(store.contacts);
};

export const saveContactMessage = (
  input: Pick<ContactMessage, "name" | "email" | "message">,
) => {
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
