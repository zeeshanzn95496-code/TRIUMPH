import { useState } from "react";
import { Star, StarHalf, Truck, BadgeCheck, ChevronRight, ArrowLeft, Bike } from "lucide-react";
import "./Models.css";
import scramblerImg from"./images/scrambler.jpg";
import speed400 from"./images/speed400.webp"
import T40 from "./images/Triumph_Bonneville_T40.jpeg"
import Thruxton from "./images/thruxton400.avif"
import T4 from "./images/t4.jpg"
import trident from "./images/trident660.avif"
import speed1200 from "./images/speedtwin.jpg"
import street765 from "./images/streettriple.jpg"
import thruxton1200 from "./images/thruxton1200.jpg"
export const MODELS = [
  {
    id: "speed-400",
    brand: "Triumph Motorcycles",
    name: "Triumph Speed 400 — 2025 Edition",
    badge: "Best Seller",
    rating: 4.8,
    reviews: "2,417",
    price: "$5,495",
    mrp: "$6,200",
    discount: "11% off",
    emi: "EMI from $229/mo",
    tag: "398cc Single • 40 PS • 6-Speed • ABS",
    image:speed400,
    images: [speed400, scramblerImg,speed1200,street765,thruxton1200], // demo: replace scramblerImg with real Speed 400 photos
  },
  {
    id: "scrambler-400X",
    brand: "Triumph Motorcycles",
    name: "Triumph Scrambler 400X — 2025 Edition",
    badge: "Best adventure in segment",
    rating: 4.8,
    reviews: "1,890",
    price: "$6,000",
    mrp: "$6,700",
    discount: "13% off",
    emi: "EMI from $260/mo",
    tag: "398cc Single • 40 PS • 19\"/17\" Wheels • ABS",
    image:scramblerImg,
  },
  {
    id: "scrambler-400xc",
    brand: "Triumph Motorcycles",
    name: "Triumph Scrambler 400X Classic — 2025 Edition",
    badge: "Heritage scrambler",
    rating: 4.7,
    reviews: "1,240",
    price: "$6,200",
    mrp: "$6,900",
    discount: "12% off",
    emi: "EMI from $270/mo",
    tag: "398cc Single • 40 PS • Spoked Wheels • ABS",
    image:scramblerImg,
  },
  {
    id: "tracker-400",
    brand: "Triumph Motorcycles",
    name: "Triumph Tracker 400 — 2025 Edition",
    badge: "Everyday adventure",
    rating: 4.6,
    reviews: "980",
    price: "$5,900",
    mrp: "$6,500",
    discount: "10% off",
    emi: "EMI from $255/mo",
    tag: "398cc Single • 40 PS • 19\"/17\" Wheels • ABS",
    image:scramblerImg,
  },
  {
    id: "t4",
    brand: "Triumph Motorcycles",
    name: "Triumph T4",
    badge: "starting",
    rating: 4.6,
    reviews: "1,204",
    price: "$3,895",
    mrp: "$5,500",
    discount: "13% off",
    emi: "EMI from $199/mo",
    tag: "398cc Single • 40 PS • 6-Speed • ABS",
    image: T4,
  },
  {
    id: "thruxton-400",
    brand: "Triumph Motorcycles",
    name: "Triumph Thruxton 400 — 2025 Edition",
    badge: "New",
    rating: 4.7,
    reviews: "986",
    price: "7,775",
    mrp: "8,400",
    discount: "9% off",
    emi: "EMI from $245/mo",
    tag: "398cc Single • 40 PS • Bobber • ABS",
    image: Thruxton,
  },
  {
    id: "bonneville-t40",
    brand: "Triumph Motorcycles",
    name: "Triumph Bonneville T40 — 2025 Edition",
    badge: "Newly launched",
    rating: 4.7,
    reviews: "1,120",
    price: "6,795",
    mrp: "7,400",
    discount: "9% off",
    emi: "EMI from $245/mo",
    tag: "398cc Single • 40 PS • Classic Roadster • ABS",
    image: T40,
  },
  {
    id: "speed-twin",
    brand: "Triumph Motorcycles",
    name: "Triumph Speed Twin — 2025 Edition",
    badge: "Modern classic",
    rating: 4.8,
    reviews: "2,310",
    price: "$8,995",
    mrp: "$9,800",
    discount: "9% off",
    emi: "EMI from $390/mo",
    tag: "649cc Parallel Twin • 64 PS • Neo-Retro Roadster • ABS",
    image: speed1200,
  },
  {
    id: "trident-660",
    brand: "Triumph Motorcycles",
    name: "Triumph Trident 660 — 2025 Edition",
    badge: "Street fighter",
    rating: 4.7,
    reviews: "1,540",
    price: "$7,995",
    mrp: "$8,700",
    discount: "9% off",
    emi: "EMI from $345/mo",
    tag: "660cc Triple • 80 PS • Naked • ABS",
    image: trident,
  },
  {
    id: "street-triple-765",
    brand: "Triumph Motorcycles",
    name: "Triumph Street Triple 765 — 2025 Edition",
    badge: "Supersport street",
    rating: 4.8,
    reviews: "3,420",
    price: "$9,995",
    mrp: "$10,800",
    discount: "9% off",
    emi: "EMI from $435/mo",
    tag: "765cc Triple • 128 PS • Naked • ABS",
    image:street765,
  },
  {
    id: "thruxton-1200",
    brand: "Triumph Motorcycles",
    name: "Triumph Thruxton 1200 — 2025 Edition",
    badge: "Big twin bobber",
    rating: 4.8,
    reviews: "1,860",
    price: "$11,995",
    mrp: "$12,900",
    discount: "9% off",
    emi: "EMI from $520/mo",
    tag: "1200cc Parallel Twin • 103 PS • Bobber • ABS",
    image: thruxton1200,
  },
];

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="model-stars">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full)
          return <Star key={i} size={14} fill="currentColor" strokeWidth={0} />;
        if (i === full && half)
          return <StarHalf key={i} size={14} fill="currentColor" strokeWidth={0} />;
        return <Star key={i} size={14} className="star-empty" strokeWidth={0} />;
      })}
    </div>
  );
}

function badgeClass(badge) {
  const b = badge.toLowerCase();
  if (b.includes("new")) return "model-card__badge--new";
  if (b.includes("best")) return "model-card__badge--best";
  if (b === "starting") return "model-card__badge--starting";
  return "";
}

export function ProductCard({ model, onTestRide, onSelect }) {
  return (
    <div className="model-card" onClick={() => onSelect?.(model)} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect?.(model)}
    >
      {/* Image */}
      <div className="model-card__image">
        {model.image ? (
          <img src={model.image} alt={model.name} />
        ) : (
          <div className="model-card__placeholder">
            <Bike size={64} strokeWidth={1} />
          </div>
        )}
        <span className={`model-card__badge ${badgeClass(model.badge)}`}>{model.badge}</span>
      </div>

      {/* Body */}
      <div className="model-card__body">
        <span className="model-card__brand">{model.brand}</span>

        <h3 className="model-card__title">{model.name}</h3>

        {/* Rating */}
        {model.rating > 0 && (
          <div className="model-card__rating">
            <Stars rating={model.rating} />
            <span className="model-card__rating-value">{model.rating}</span>
            <span className="model-card__reviews">({model.reviews})</span>
          </div>
        )}

        {/* Specs tag */}
        <p className="model-card__tag">{model.tag}</p>

        {/* Price row */}
        <div className="model-card__price-row">
          <span className="model-card__price">{model.price}</span>
          {model.mrp !== "—" && (
            <span className="model-card__mrp">{model.mrp}</span>
          )}
          {model.discount && (
            <span className="model-card__discount">{model.discount}</span>
          )}
        </div>
        <p className="model-card__emi">{model.emi}</p>

        {/* Delivery-ish line */}
        <div className="model-card__delivery">
          <Truck size={13} />
          <span>Free test ride at your nearest showroom</span>
        </div>

        {/* CTA */}
        <button
          className="model-card__cta"
          onClick={(e) => {
            e.stopPropagation();
            onTestRide?.();
          }}
        >
          <BadgeCheck size={14} />
          Book Test Ride
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

const priceValue = (p) => parseInt(String(p).replace(/[^0-9]/g, ""), 10) || 0;

function Models({ onTestRide, onSelect, onBack }) {
  const [sortBy, setSortBy] = useState("featured");

  const visibleModels = [...MODELS].sort((a, b) => {
    if (sortBy === "price-asc") return priceValue(a.price) - priceValue(b.price);
    if (sortBy === "price-desc") return priceValue(b.price) - priceValue(a.price);
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <section className="models-section" id="models">
      {onBack && (
        <div className="models-section__topbar">
          <button className="models-section__back" onClick={onBack}>
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      )}

      <div className="models-section__header">
        <span className="models-section__eyebrow">Our Models</span>
        <h2 className="models-section__title">Ride The class</h2>
      </div>

      <div className="models-section__toolbar">
        <select
          className="models-section__sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort models"
        >
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="models-section__grid">
        {visibleModels.map((model) => (
          <ProductCard
            key={model.id}
            model={model}
            onTestRide={onTestRide}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default Models;
