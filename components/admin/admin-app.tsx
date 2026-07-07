"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  deleteProduct,
  getContactMessages,
  getNewsletters,
  getProducts,
  getSiteContent,
  initializeLocalStore,
  saveProduct,
  updateSiteContent,
} from "@/lib/data/repository";
import { seedContacts, seedNewsletters, seedProducts, seedSiteContent } from "@/lib/data/seed";
import type {
  ContactMessage,
  Newsletter,
  Product,
  ProductCategory,
  ProductGender,
  SiteContent,
} from "@/lib/data/types";

type AdminTab = "dashboard" | "products" | "hero" | "newsletter" | "contacts";

const tabs: Array<{ id: AdminTab; label: string }> = [
  { id: "dashboard", label: "仪表盘" },
  { id: "products", label: "商品管理" },
  { id: "hero", label: "Hero 管理" },
  { id: "newsletter", label: "Newsletter" },
  { id: "contacts", label: "Contact" },
];

const emptyProduct = {
  id: "",
  slug: "",
  title: "",
  description: "",
  price: 0,
  gender: "Women" as ProductGender,
  category: "Training" as ProductCategory,
  colors: "Black",
  sizes: "XS,S,M,L",
  images: "",
  featured: false,
};

type ProductFormState = typeof emptyProduct;

export function AdminApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [login, setLogin] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [products, setProducts] = useState<Product[]>(() => seedProducts);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(() => seedSiteContent);
  const [newsletters, setNewsletters] = useState<Newsletter[]>(() => seedNewsletters);
  const [contacts, setContacts] = useState<ContactMessage[]>(() => seedContacts);
  const [productForm, setProductForm] = useState<ProductFormState>(emptyProduct);
  const [heroForm, setHeroForm] = useState(seedSiteContent.hero);

  const refresh = async () => {
    setProducts(await getProducts());
    const nextContent = await getSiteContent();
    setSiteContent(nextContent);
    setHeroForm(nextContent.hero);
    setNewsletters(await getNewsletters());
    setContacts(await getContactMessages());
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(async () => {
      await initializeLocalStore();
      await refresh();
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const featuredCount = useMemo(
    () => products.filter((product) => product.featured).length,
    [products],
  );

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (login.username === "admin" && login.password === "123456") {
      setLoggedIn(true);
      setLoginError("");
      return;
    }

    setLoginError("账号或密码错误");
  };

  const submitHero = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const updated = await updateSiteContent({ hero: heroForm });
    setSiteContent(updated);
  };

  const editProduct = (product: Product) => {
    setProductForm({
      id: product.id,
      slug: product.slug,
      title: product.title,
      description: product.description,
      price: product.price,
      gender: product.gender,
      category: product.category,
      colors: product.colors.join(","),
      sizes: product.sizes.join(","),
      images: product.images.join("\n"),
      featured: product.featured,
    });
    setActiveTab("products");
  };

  const submitProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await saveProduct({
      id: productForm.id || undefined,
      slug: productForm.slug.trim() || productForm.title.toLowerCase().replaceAll(" ", "-"),
      title: productForm.title.trim(),
      description: productForm.description.trim(),
      price: Number(productForm.price),
      gender: productForm.gender,
      category: productForm.category,
      colors: productForm.colors.split(",").map((item) => item.trim()).filter(Boolean),
      sizes: productForm.sizes.split(",").map((item) => item.trim()).filter(Boolean),
      images: productForm.images.split("\n").map((item) => item.trim()).filter(Boolean),
      featured: productForm.featured,
    });

    setProductForm(emptyProduct);
    await refresh();
  };

  const removeProduct = async (id: string) => {
    await deleteProduct(id);
    await refresh();
  };

  if (!loggedIn) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f6f6f6] px-5">
        <form onSubmit={submitLogin} className="w-full max-w-sm bg-white p-8">
          <p className="text-2xl font-semibold tracking-[0.32em]">FORMA</p>
          <h1 className="mt-10 text-3xl font-semibold">后台登录</h1>
          <p className="mt-3 text-sm text-[#666666]">Demo 账号：admin / 123456</p>
          <div className="mt-8 grid gap-5">
            <div>
              <label htmlFor="admin-username" className="mb-2 block text-sm text-[#666666]">
                用户名
              </label>
              <input
                id="admin-username"
                value={login.username}
                onChange={(event) => setLogin((current) => ({ ...current, username: event.target.value }))}
                className="h-12 w-full border border-[#d8d8d8] px-4 outline-none focus:border-black"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm text-[#666666]">
                密码
              </label>
              <input
                id="admin-password"
                type="password"
                value={login.password}
                onChange={(event) => setLogin((current) => ({ ...current, password: event.target.value }))}
                className="h-12 w-full border border-[#d8d8d8] px-4 outline-none focus:border-black"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-8 h-12 w-full bg-black text-sm font-medium tracking-[0.16em] text-white"
          >
            登录后台
          </button>
          {loginError ? <p className="mt-4 text-sm text-red-600">{loginError}</p> : null}
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f6f6] text-black">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-[#eeeeee] bg-white p-6">
          <p className="text-xl font-semibold tracking-[0.32em]">FORMA</p>
          <div className="mt-10 grid gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-11 px-4 text-left text-sm transition ${
                  activeTab === tab.id ? "bg-black text-white" : "text-[#666666] hover:bg-[#f6f6f6]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        <section className="p-5 sm:p-8 lg:p-10">
          {activeTab === "dashboard" ? (
            <AdminPanel title="仪表盘">
              <div className="grid gap-4 md:grid-cols-4">
                {[
                  ["Products", products.length],
                  ["Featured", featuredCount],
                  ["Newsletter", newsletters.length],
                  ["Contacts", contacts.length],
                ].map(([label, value]) => (
                  <div key={label} className="bg-white p-6">
                    <p className="text-sm text-[#666666]">{label}</p>
                    <p className="mt-4 text-4xl font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </AdminPanel>
          ) : null}

          {activeTab === "products" ? (
            <AdminPanel title="商品管理">
              <form onSubmit={submitProduct} className="grid gap-4 bg-white p-5 lg:grid-cols-2">
                <AdminInput label="标题" value={productForm.title} onChange={(value) => setProductForm((current) => ({ ...current, title: value }))} />
                <AdminInput label="Slug" value={productForm.slug} onChange={(value) => setProductForm((current) => ({ ...current, slug: value }))} />
                <AdminInput label="价格" value={String(productForm.price)} type="number" onChange={(value) => setProductForm((current) => ({ ...current, price: Number(value) }))} />
                <div>
                  <label className="mb-2 block text-sm text-[#666666]">性别</label>
                  <select value={productForm.gender} onChange={(event) => setProductForm((current) => ({ ...current, gender: event.target.value as ProductGender }))} className="h-11 w-full border border-[#d8d8d8] px-3">
                    <option>Men</option>
                    <option>Women</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-[#666666]">分类</label>
                  <select value={productForm.category} onChange={(event) => setProductForm((current) => ({ ...current, category: event.target.value as ProductCategory }))} className="h-11 w-full border border-[#d8d8d8] px-3">
                    <option>Running</option>
                    <option>Training</option>
                    <option>Outdoor</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <AdminInput label="颜色，逗号分隔" value={productForm.colors} onChange={(value) => setProductForm((current) => ({ ...current, colors: value }))} />
                <AdminInput label="尺码，逗号分隔" value={productForm.sizes} onChange={(value) => setProductForm((current) => ({ ...current, sizes: value }))} />
                <label className="flex items-center gap-3 text-sm text-[#666666]">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(event) => setProductForm((current) => ({ ...current, featured: event.target.checked }))}
                  />
                  Featured
                </label>
                <div className="lg:col-span-2">
                  <label className="mb-2 block text-sm text-[#666666]">描述</label>
                  <textarea value={productForm.description} onChange={(event) => setProductForm((current) => ({ ...current, description: event.target.value }))} rows={3} className="w-full border border-[#d8d8d8] px-3 py-2" />
                </div>
                <div className="lg:col-span-2">
                  <label className="mb-2 block text-sm text-[#666666]">图片 URL，每行一个</label>
                  <textarea value={productForm.images} onChange={(event) => setProductForm((current) => ({ ...current, images: event.target.value }))} rows={3} className="w-full border border-[#d8d8d8] px-3 py-2" />
                </div>
                <button type="submit" className="h-11 bg-black px-6 text-sm text-white">
                  保存商品
                </button>
              </form>

              <div className="mt-6 overflow-x-auto bg-white">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-[#eeeeee] text-[#666666]">
                    <tr>
                      <th className="p-4">Image</th>
                      <th className="p-4">Title</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-[#eeeeee]">
                        <td className="p-4">
                          <Image
                            src={product.images[0]}
                            alt=""
                            width={56}
                            height={56}
                            className="h-14 w-14 object-cover"
                          />
                        </td>
                        <td className="p-4">{product.title}</td>
                        <td className="p-4">{product.category}</td>
                        <td className="p-4">${product.price}</td>
                        <td className="p-4">
                          <button type="button" onClick={() => editProduct(product)} className="mr-4 underline">
                            编辑
                          </button>
                          <button type="button" onClick={() => removeProduct(product.id)} className="text-red-600 underline">
                            删除
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AdminPanel>
          ) : null}

          {activeTab === "hero" && siteContent ? (
            <AdminPanel title="Hero 管理">
              <form onSubmit={submitHero} className="grid gap-4 bg-white p-5">
                <AdminInput label="Title" value={heroForm.title} onChange={(value) => setHeroForm((current) => ({ ...current, title: value }))} />
                <AdminInput label="Subtitle" value={heroForm.subtitle} onChange={(value) => setHeroForm((current) => ({ ...current, subtitle: value }))} />
                <AdminInput label="Button Text" value={heroForm.buttonText} onChange={(value) => setHeroForm((current) => ({ ...current, buttonText: value }))} />
                <AdminInput label="Image URL" value={heroForm.image} onChange={(value) => setHeroForm((current) => ({ ...current, image: value }))} />
                <button type="submit" className="h-11 w-36 bg-black text-sm text-white">
                  保存 Hero
                </button>
              </form>
            </AdminPanel>
          ) : null}

          {activeTab === "newsletter" ? (
            <AdminPanel title="Newsletter">
              <SimpleList items={newsletters.map((item) => `${item.email} / ${new Date(item.createdAt).toLocaleString()}`)} empty="暂无订阅" />
            </AdminPanel>
          ) : null}

          {activeTab === "contacts" ? (
            <AdminPanel title="Contact">
              <SimpleList items={contacts.map((item) => `${item.name} / ${item.email} / ${item.message}`)} empty="暂无留言" />
            </AdminPanel>
          ) : null}
        </section>
      </div>
    </main>
  );
}

function AdminPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold">{title}</h1>
      {children}
    </div>
  );
}

function AdminInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  const id = `admin-${label.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-[#666666]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full border border-[#d8d8d8] px-3 outline-none focus:border-black"
      />
    </div>
  );
}

function SimpleList({ items, empty }: { items: string[]; empty: string }) {
  return (
    <div className="bg-white">
      {items.length ? (
        items.map((item) => (
          <div key={item} className="border-b border-[#eeeeee] p-4 text-sm text-[#666666]">
            {item}
          </div>
        ))
      ) : (
        <p className="p-4 text-sm text-[#666666]">{empty}</p>
      )}
    </div>
  );
}
