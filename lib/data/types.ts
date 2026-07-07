export type ProductGender = "Men" | "Women";
export type ProductCategory = "Running" | "Training" | "Outdoor" | "Accessories";

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  gender: ProductGender;
  category: ProductCategory;
  colors: string[];
  sizes: string[];
  images: string[];
  featured: boolean;
  createdAt: string;
};

export type ProductInput = Omit<Product, "id" | "createdAt"> &
  Partial<Pick<Product, "id" | "createdAt">>;

export type HeroContent = {
  title: string;
  subtitle: string;
  buttonText: string;
  image: string;
};

export type BrandStoryContent = {
  title: string;
  body: string;
  image: string;
};

export type CollectionContent = {
  title: ProductCategory;
  description: string;
  image: string;
};

export type LifestyleBannerContent = {
  title: string;
  subtitle: string;
  image: string;
};

export type SiteContent = {
  hero: HeroContent;
  brandStory: BrandStoryContent;
  collections: CollectionContent[];
  lifestyleBanner: LifestyleBannerContent;
};

export type Newsletter = {
  id: string;
  email: string;
  createdAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

export type ProductFilters = {
  gender?: ProductGender | "All";
  category?: ProductCategory | "All";
};
