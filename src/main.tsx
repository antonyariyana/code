import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { products, type Product } from "./products";
import "./style.css";

const purchaseUrls: Record<string, string> = {
  "visvim-varsity-jacket-0126205013012":
    "https://nomadshop.net/products/mens-varsity-jacket-navy-0126205013012",
  "ssstein-super-fine-wool-milled-knit-hood-jacket":
    "https://havenshop.com/products/ssstein-super-fine-wool-milled-knit-hood-jacket-grey-fw26",
  "levis-vintage-clothing-1933-501-one-wash":
    "https://havenshop.com/products/levis-vintage-clothing-lvc-1933-501-one-wash-ss26",
  "chrome-hearts-baby-fat-pendant":
    "https://www.kenshi.ca/products/chrome-hearts-baby-fat-pendant-pendant-only-1",
  "prada-americas-cup-sneakers-4e3400":
    "https://www.prada.com/ca/en/p/patent-leather-and-technical-fabric-prada-americas-cup-sneakers/4E3400_ASZ_F0FJT_F_G000",
};

function ProductThumbnail({ product }: { product: Product }) {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = product.brand
    .split(/[\s(&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <span className="block aspect-square w-full overflow-hidden">
      {product.image && !imageFailed ? (
        <img
          src={product.image.src}
          alt={product.image.alt}
          className="h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span
          role="img"
          aria-label={`${product.brand} product image unavailable`}
          className="grid h-full w-full place-items-center bg-[#e9e7e1] font-serif text-[clamp(2rem,7vw,5rem)] font-light tracking-[-0.08em] text-black/80"
        >
          {initials}
        </span>
      )}
    </span>
  );
}

function Storefront() {
  return (
    <main className="flex min-h-[100vh] min-h-[100dvh] items-center bg-[#f7f6f2] pl-4 sm:pl-8">
      <div
        className="store-product-row flex w-full gap-3 overflow-x-auto pr-4 sm:gap-4 sm:pr-8"
        role="region"
        aria-label="Product thumbnails"
        tabIndex={0}
        onKeyDown={(event) => {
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
        {products.map((product) => {
          const purchaseUrl = purchaseUrls[product.id];
          return (
            <div
              key={product.id}
              className="w-[min(72vw,420px)] shrink-0 snap-start sm:w-[min(31vw,440px)]"
            >
              {purchaseUrl ? (
                <a
                  href={purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Shop ${product.title} by ${product.brand}`}
                  className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  <ProductThumbnail product={product} />
                </a>
              ) : (
                <ProductThumbnail product={product} />
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}

const rootElement = document.getElementById("store-root");
if (!rootElement) throw new Error("Store root element was not found.");

createRoot(rootElement).render(
  <React.StrictMode>
    <Storefront />
  </React.StrictMode>,
);
