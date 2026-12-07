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
    "https://www.prada.com/ca/en/p/patent-leather-and-technical-fabric-prada-americas-cup-sneakers/4E3400_ASZ_F0FJT_F_G000?utm_campaign=GoogleShopping_CA&utm_medium=CPC&utm_source=Google&utm_content=PMax&s_kwcid=AL!8549!3!!!!x!!&gclsrc=aw.ds&gad_source=1&gad_campaignid=19815172725&gbraid=0AAAAADgVuh9hYZw2boZMKytqrY8Ih7EEZ&gclid=Cj0KCQiArNTYBhCTARIsAFDons86_Mj2_MeRDrVzn3jp6BEHtpp4gBMWaTENRKPOB98jsTPT9_dV3ncaApwzEALw_wcB",
  "kalustekiila-rosewood-leather-loveseat":
    "https://gufffurniture.com/products/rosewood-leather-loveseat",
  "svend-aage-holm-sorensen-fishing-pole-floor-lamp":
    "https://gufffurniture.com/products/fishing-pole-floor-lamp-by-svend-aage-holm-sorensen-denmark",
  "karl-marx-das-kapital-first-edition-set":
    "https://www.sothebys.com/en/buy/pdp/luxury/books-&-manuscripts/book/history,-travel,-exploration/_karl-marx-das-kapital-first-edition-book-5230",
};

function ProductThumbnail({
  product,
  onImageError,
}: {
  product: Product;
  onImageError: () => void;
}) {
  if (!product.image) return null;
  return (
    <span className="block aspect-square w-full overflow-hidden">
      <img
        src={product.image.src}
        alt={product.image.alt}
        className="h-full w-full object-cover object-center"
        loading="lazy"
        decoding="async"
        onError={onImageError}
      />
    </span>
  );
}

function Storefront() {
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());
  const visibleProducts = products.filter(
    (product) =>
      product.image && purchaseUrls[product.id] && !failedImages.has(product.id),
  );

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
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="w-[min(72vw,420px)] shrink-0 snap-start sm:w-[min(31vw,440px)]"
          >
            <a
              href={purchaseUrls[product.id]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Shop ${product.title} by ${product.brand}`}
              className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <ProductThumbnail
                product={product}
                onImageError={() =>
                  setFailedImages((previous) => new Set(previous).add(product.id))
                }
              />
            </a>
          </div>
        ))}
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
