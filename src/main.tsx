import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  productCategories,
  products,
  type Product,
  type ProductCategory,
  type ProductOption,
} from "./products";
import "./style.css";

const categoryArtwork: Record<ProductCategory, string> = {
  Apparel: "bg-[#e9e7e1]",
  Footwear: "bg-[#e5e8e8]",
  Jewelry: "bg-[#ece8e2]",
  "Furniture & Lighting": "bg-[#e9e5dd]",
  "Collectibles & Media": "bg-[#e4e3df]",
};

function formatPrice(price: Product["price"]): string {
  if (price.amount === null || price.currency === null) return "price not listed";
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: price.currency,
  }).format(price.amount);
}

function ProductArtwork({ product }: { product: Product }) {
  return (
    <span
      className={`relative flex aspect-square items-center justify-center overflow-hidden ${
        product.image
          ? "bg-white"
          : `flex-col justify-between p-5 sm:p-6 ${categoryArtwork[product.category]}`
      }`}
    >
      {product.image ? (
        <img
          src={product.image.src}
          alt={product.image.alt}
          className="h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span
          className="flex h-full w-full flex-col justify-between"
          aria-hidden="true"
        >
          <span className="flex items-start justify-between text-[10px] uppercase tracking-[0.18em] text-black/55">
            <span>{product.category}</span>
            <span>{product.id.slice(0, 2)}</span>
          </span>
          <span className="grid flex-1 place-items-center">
            <span className="font-serif text-[clamp(2rem,7vw,5rem)] font-light tracking-[-0.08em] text-black/80">
              {product.brand
                .split(/[\s(&]+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
            </span>
          </span>
          <span className="h-px w-full bg-black/20" />
          <span className="pt-3 text-[10px] uppercase tracking-[0.18em] text-black/55">
            {product.subcategory ?? product.category}
          </span>
        </span>
      )}
    </span>
  );
}

function ProductCard({
  product,
  index,
  onSelect,
}: {
  product: Product;
  index: number;
  onSelect: (product: Product) => void;
}) {
  return (
    <article className="group w-[min(68vw,280px)] shrink-0 snap-start sm:w-[min(32vw,300px)] lg:w-[min(31vw,380px)]">
      <button
        className="block w-full text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black"
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View ${product.title} by ${product.brand}`}
      >
        <ProductArtwork product={product} />
      </button>
      <div className="flex items-start justify-between gap-4 pt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          {String(index + 1).padStart(2, "0")} / {product.brand}
        </p>
        {product.availability === "sold-out" && (
          <span className="shrink-0 text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            sold
          </span>
        )}
      </div>
      <h2 className="mt-2 text-sm font-normal leading-snug">
        <button
          type="button"
          className="text-left group-hover:underline group-hover:underline-offset-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-black"
          onClick={() => onSelect(product)}
          aria-label={`View ${product.title} by ${product.brand}`}
        >
          {product.title}
        </button>
      </h2>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-neutral-600">
        <span>{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <span className="text-neutral-400 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
        {product.discountPercentage !== undefined && (
          <span>{product.discountPercentage}% off</span>
        )}
      </div>
    </article>
  );
}

function ProductRow({
  category,
  items,
  onSelect,
}: {
  category: ProductCategory;
  items: Product[];
  onSelect: (product: Product) => void;
}) {
  return (
    <section className="mb-9 sm:mb-12" aria-labelledby={`category-${category}`}>
      <h2
        id={`category-${category}`}
        className="mb-3 text-[10px] uppercase tracking-[0.15em] text-neutral-500"
      >
        {category}
      </h2>
      <div
        className="store-product-row flex gap-3 overflow-x-auto pb-2 sm:gap-4"
        role="region"
        aria-label={`${category} products`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            event.currentTarget.scrollBy({
              left: event.key === "ArrowRight" ? 280 : -280,
              behavior: "smooth",
            });
          }
        }}
        onWheel={(event) => {
          const row = event.currentTarget;
          if (row.scrollWidth > row.clientWidth) {
            event.preventDefault();
            row.scrollLeft += event.deltaY || event.deltaX;
          }
        }}
      >
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            index={products.indexOf(product)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

function OptionList({
  options,
  selected,
  onSelect,
}: {
  options: ProductOption[];
  selected: string;
  onSelect: (label: string) => void;
}) {
  if (options.length === 0) {
    return <p className="text-sm text-neutral-500">Options not listed.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          disabled={option.availability === "sold-out"}
          aria-pressed={selected === option.label}
          onClick={() => onSelect(option.label)}
          className={`border px-3 py-2 text-xs transition-colors disabled:cursor-not-allowed disabled:text-neutral-400 ${
            selected === option.label
              ? "border-black bg-black text-white"
              : "border-neutral-300 hover:border-black disabled:border-neutral-200"
          }`}
        >
          {option.label}
          {option.quantityRemaining !== undefined &&
            ` · ${option.quantityRemaining} remaining`}
          {option.availability === "sold-out" && " · sold out"}
        </button>
      ))}
    </div>
  );
}

function ProductDetail({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const availableOption = product.options.find(
    (option) => option.availability !== "sold-out",
  );
  const [selectedOption, setSelectedOption] = useState(
    availableOption?.label ?? product.options[0]?.label ?? "",
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-detail-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="m-auto max-h-[92dvh] w-[min(94vw,1000px)] max-w-none overflow-y-auto bg-[#f7f6f2] p-0 text-black backdrop:bg-black/50"
    >
      <div className="grid min-h-full md:grid-cols-[0.9fr_1.1fr]">
        <div className="p-5 sm:p-8">
          <ProductArtwork product={product} />
          <p className="mt-3 text-[10px] uppercase tracking-[0.15em] text-neutral-500">
            {product.category}
            {product.subcategory && ` / ${product.subcategory}`}
          </p>
        </div>
        <div className="p-5 pt-1 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              {product.brand}
            </p>
            <button
              className="shrink-0 text-xs uppercase tracking-[0.16em] hover:underline"
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
            >
              close <span aria-hidden="true">×</span>
            </button>
          </div>
          <h2
            id="product-detail-title"
            className="mt-4 text-2xl font-normal leading-tight sm:text-3xl"
          >
            {product.title}
          </h2>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
            <span>{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {product.discountPercentage !== undefined && (
              <span>{product.discountPercentage}% off</span>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {product.description}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.12em] text-neutral-500">
            {product.availability === "sold-out"
              ? "Sold out"
              : product.availability === "available"
                ? "Available"
                : "Availability not listed"}
            {product.condition && ` · ${product.condition}`}
          </p>

          <section className="mt-7 border-t border-neutral-300 pt-5">
            <h3 className="mb-3 text-[10px] uppercase tracking-[0.18em]">
              Size / options
            </h3>
            <OptionList
              options={product.options}
              selected={selectedOption}
              onSelect={setSelectedOption}
            />
          </section>

          <section className="mt-7 border-t border-neutral-300 pt-5">
            <h3 className="mb-3 text-[10px] uppercase tracking-[0.18em]">
              Details
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-neutral-600">
              {product.specifications.map((specification) => (
                <li key={specification}>{specification}</li>
              ))}
            </ul>
          </section>

          {product.sizeChart && (
            <section className="mt-7 border-t border-neutral-300 pt-5">
              <h3 className="mb-3 text-[10px] uppercase tracking-[0.18em]">
                Approximate measurements · cm
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-neutral-300 text-neutral-500">
                      <th className="py-2 pr-3 font-normal">Waist</th>
                      <th className="py-2 pr-3 font-normal">½ waist</th>
                      <th className="py-2 pr-3 font-normal">Inseam</th>
                      <th className="py-2 font-normal">Leg opening</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizeChart.map((row) => (
                      <tr className="border-b border-neutral-200" key={row.size}>
                        <td className="py-2 pr-3">{row.size}</td>
                        <td className="py-2 pr-3">{row.waistHalfCm}</td>
                        <td className="py-2 pr-3">{row.inseamCm}</td>
                        <td className="py-2">{row.legOpeningCm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {product.includedFilms && (
            <details className="mt-7 border-t border-neutral-300 pt-5">
              <summary className="cursor-pointer text-[10px] uppercase tracking-[0.18em]">
                Included films ({product.includedFilms.length} listed)
              </summary>
              <ul className="mt-4 grid gap-2 text-sm text-neutral-600 sm:grid-cols-2">
                {product.includedFilms.map((film) => (
                  <li key={film}>{film}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </dialog>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center justify-center gap-5">
      <a
        href="https://instagram.com/praveen.ari"
        target="_blank"
        rel="noopener"
        aria-label="instagram"
        className="transition-opacity hover:opacity-60"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".6" />
        </svg>
      </a>
      <a
        href="https://tiktok.com/@norsidesonny"
        target="_blank"
        rel="noopener"
        aria-label="tiktok"
        className="transition-opacity hover:opacity-60"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2 4.2 5 4.5" />
        </svg>
      </a>
      <a
        href="https://www.youtube.com/@sonnyariya"
        target="_blank"
        rel="noopener"
        aria-label="youtube"
        className="transition-opacity hover:opacity-60"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="M10 9.5v5l4.5-2.5z" />
        </svg>
      </a>
    </div>
  );
}

function Storefront() {
  const [activeCategory, setActiveCategory] = useState<
    ProductCategory | "All"
  >("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const visibleProducts = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );
  const visibleCategories =
    activeCategory === "All" ? productCategories : [activeCategory];

  return (
    <div className="flex min-h-[100vh] min-h-[100dvh] flex-col bg-[#f7f6f2] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] text-sm text-black antialiased sm:px-8">
      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-neutral-300 pb-4">
        <a
          href="/"
          className="text-[10px] uppercase tracking-[0.18em] hover:opacity-60"
        >
          antonypraveen
        </a>
        <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">
          store
        </span>
      </header>

      <main className="mx-auto w-full max-w-[1440px] flex-1">
        <section className="flex items-center justify-between py-6">
          <h1 className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            selected objects
          </h1>
          <p className="text-[10px] uppercase tracking-[0.14em] text-neutral-500">
            {visibleProducts.length} pieces
          </p>
        </section>

        <nav
          aria-label="Filter products by category"
          className="mb-8 flex flex-wrap justify-center gap-x-5 gap-y-3 border-b border-neutral-300 pb-5"
        >
          {(["All", ...productCategories] as const).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`text-[10px] uppercase tracking-[0.13em] transition-colors ${
                activeCategory === category
                  ? "text-black underline underline-offset-4"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </nav>

        {visibleCategories.map((category) => {
          const categoryProducts = visibleProducts.filter(
            (product) => product.category === category,
          );
          return categoryProducts.length > 0 ? (
            <ProductRow
              key={category}
              category={category}
              items={categoryProducts}
              onSelect={setSelectedProduct}
            />
          ) : null;
        })}
      </main>

      <footer className="mx-auto mt-16 flex w-full max-w-[1440px] flex-col items-center gap-5 border-t border-neutral-300 pt-5">
        <a
          href="/"
          className="text-xs hover:underline hover:underline-offset-4"
        >
          back
        </a>
        <SocialLinks />
      </footer>

      {selectedProduct && (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

const rootElement = document.getElementById("store-root");
if (!rootElement) throw new Error("Store root element was not found.");

createRoot(rootElement).render(
  <React.StrictMode>
    <Storefront />
  </React.StrictMode>,
);
