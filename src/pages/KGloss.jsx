
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

import { supabase } from "../lib/supabase";
import "../App.css";
import "./KGloss.css";

const CART_KEY = "kennyscent-cart";

const imageBase = `${import.meta.env.BASE_URL}gloss/`;

// K'S GLOSS SLIDESHOW IMAGES
const modelImages = [
  {
    src: "gloss-display.jpg",
    alt: "K'S GLOSS nude shade model",
  },
  {
    src: "gloss-shades-flatlay.jpg",
    alt: "K'S GLOSS shimmer shade collection",
  },
  {
    src: "ks-gloss-collection-bowl.jpeg",
    alt: "K'S GLOSS collection displayed in a bowl",
  },
  {
    src: "ks-gloss-display-stand.jpeg",
    alt: "K'S GLOSS collection on display stand",
  },
];

export default function Gloss() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedGlossName, setAddedGlossName] = useState("");

  // =================================
  // AUTOMATIC MODEL SLIDESHOW
  // =================================

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((previous) =>
        (previous + 1) % modelImages.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // =================================
  // LOAD GLOSS PRODUCTS FROM SUPABASE
  // =================================

  useEffect(() => {
    const loadGlossProducts = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .in("category", [
          "kays_gloss",
          "kays_gloss_color_change",
        ])
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (error) {
        setError(
          "Could not load gloss products. Please try again."
        );

        console.error("Gloss products error:", error);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    loadGlossProducts();
  }, []);

  // =================================
  // FORMAT PRICE
  // =================================

  const formatPrice = (price) => {
    if (
      price === null ||
      price === undefined ||
      price === ""
    ) {
      return "Price coming soon";
    }

    return `₦${Number(price).toLocaleString("en-NG")}`;
  };

  // =================================
  // PRODUCT IMAGE PATH
  // =================================

  const getProductImage = (imageUrl) => {
    if (!imageUrl) return "";

    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }

    return `${import.meta.env.BASE_URL}${imageUrl.replace(/^\/+/, "")}`;
  };

  // =================================
  // ADD GLOSS TO SHOPPING CART
  // =================================

  const handleAddToCart = (product) => {
    if (
      !product.in_stock ||
      product.price === null ||
      product.price === undefined ||
      product.price === ""
    ) {
      return;
    }

    let cart = [];

    try {
      cart = JSON.parse(
        localStorage.getItem(CART_KEY) || "[]"
      );

      if (!Array.isArray(cart)) {
        cart = [];
      }
    } catch {
      cart = [];
    }

    const cartId = `gloss-${product.id}`;

    const existingItem = cart.find(
      (item) => item.id === cartId
    );

    if (existingItem) {
      cart = cart.map((item) =>
        item.id === cartId
          ? {
              ...item,
              quantity: Number(item.quantity || 1) + 1,
            }
          : item
      );
    } else {
      cart.push({
        id: cartId,
        productId: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image_url,
        quantity: 1,
        category: "K'S Gloss",
      });
    }

    localStorage.setItem(
      CART_KEY,
      JSON.stringify(cart)
    );

    window.dispatchEvent(new Event("cartUpdated"));

    setAddedGlossName(product.name);
  };

  // =================================
  // SLIDESHOW CONTROLS
  // =================================

  const nextSlide = () => {
    setActiveSlide(
      (previous) =>
        (previous + 1) % modelImages.length
    );
  };

  const previousSlide = () => {
    setActiveSlide(
      (previous) =>
        (previous - 1 + modelImages.length) %
        modelImages.length
    );
  };

  // =================================
  // PAGE CONTENT
  // =================================

  return (
    <main className="gloss-page">

      {/* =================================
          HERO SECTION
      ================================= */}

      <section className="gloss-hero">

        <div className="gloss-hero-content">

          <p className="gloss-tagline">
            K'S BEAUTY COLLECTION
          </p>

          <h1>K'S GLOSS</h1>

          <h2>
            A little shine.
            <br />
            A lot of confidence.
          </h2>

          <p>
            Discover your perfect finishing touch with
            K'S GLOSS. Beauty, simplicity and confidence
            in every application.
          </p>

          <a
            href="#gloss-products"
            className="gloss-button"
          >
            Shop K'S GLOSS
          </a>

        </div>

        {/* AUTOMATIC MODEL SLIDESHOW */}

        <div className="gloss-slideshow">

          <img
            key={activeSlide}
            src={`${imageBase}${modelImages[activeSlide].src}`}
            alt={modelImages[activeSlide].alt}
            className="gloss-slide-image"
          />

          <button
            type="button"
            className="gloss-slide-arrow gloss-slide-prev"
            onClick={previousSlide}
            aria-label="Previous picture"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            className="gloss-slide-arrow gloss-slide-next"
            onClick={nextSlide}
            aria-label="Next picture"
          >
            <ChevronRight size={24} />
          </button>

          <div className="gloss-slide-dots">

            {modelImages.map((image, index) => (
              <button
                type="button"
                key={image.src}
                className={
                  activeSlide === index ? "active" : ""
                }
                onClick={() => setActiveSlide(index)}
                aria-label={`Show picture ${index + 1}`}
              />
            ))}

          </div>

        </div>

      </section>

      {/* =================================
          INTRODUCTION
      ================================= */}

      <section className="gloss-intro">

        <p className="gloss-tagline">
          MADE TO MAKE YOU SHINE
        </p>

        <h2>Beauty in Every Detail</h2>

        <p>
          Your lips deserve a little extra love.
          Explore the K'S GLOSS collection and find
          the perfect shade for every mood.
        </p>

      </section>

      {/* =================================
          PRODUCT COLLECTION
      ================================= */}

      <section
        className="gloss-products-section"
        id="gloss-products"
      >

        <div className="gloss-products-heading">

          <p className="gloss-tagline">
            THE COLLECTION
          </p>

          <h2>Find Your Perfect Gloss</h2>

          <p>
            Beautiful shades. Beautiful shine.
            Made for every version of you.
          </p>

        </div>

        {/* LOADING */}

        {loading ? (

          <p className="gloss-message">
            Loading K'S GLOSS collection...
          </p>

        ) : error ? (

          <p className="gloss-message gloss-error">
            {error}
          </p>

        ) : products.length === 0 ? (

          <p className="gloss-message">
            Our gloss collection is being prepared.
            Check back soon!
          </p>

        ) : (

          /* PRODUCT CARDS */

          <div className="gloss-product-grid">

            {products.map((product) => (

              <article
                className="gloss-product-card"
                key={product.id}
              >

                {/* PRODUCT IMAGE */}

                <div className="gloss-product-image">

                  {product.image_url ? (

                    <img
                      src={getProductImage(product.image_url)}
                      alt={product.name}
                      loading="lazy"
                    />

                  ) : (

                    <div className="gloss-no-image">
                      K'S GLOSS
                    </div>

                  )}

                  {!product.in_stock && (
                    <span className="gloss-out-of-stock">
                      Out of Stock
                    </span>
                  )}

                </div>

                {/* PRODUCT DETAILS */}

                <div className="gloss-product-details">

                  <span className="gloss-product-brand">

                    {product.category ===
                    "kays_gloss_color_change"
                      ? "COLOUR CHANGE GLOSS"
                      : "K'S GLOSS"}

                  </span>

                  <h3>{product.name}</h3>

                  {/* PRICE */}

                  <p className="gloss-product-price">
                    {formatPrice(product.price)}
                  </p>

                  {/* DESCRIPTION */}

                  {product.description && (
                    <p className="gloss-product-description">
                      {product.description}
                    </p>
                  )}

                  {/* ADD TO CART */}

                  <button
                    className="gloss-order-button"
                    disabled={
                      !product.in_stock ||
                      product.price === null ||
                      product.price === undefined ||
                      product.price === ""
                    }
                    onClick={() => handleAddToCart(product)}
                  >

                    <ShoppingCart size={17} />

                    {!product.in_stock
                      ? "Unavailable"
                      : product.price == null ||
                        product.price === ""
                      ? "Price Coming Soon"
                      : "Add to Cart"}

                  </button>

                </div>

              </article>

            ))}

          </div>

        )}

        {/* CART SUCCESS MESSAGE */}

        {addedGlossName && (

          <div
            className="gloss-cart-message"
            role="status"
          >

            <p>
              <strong>{addedGlossName}</strong> has
              been added to your cart!
            </p>

            <Link to="/cart">
              View Cart <ArrowRight size={16} />
            </Link>

          </div>

        )}

      </section>

      {/* =================================
          COLLECTION DISPLAY
      ================================= */}

      <section className="gloss-collection">

        <div className="gloss-collection-image">

          <img
            src={`${imageBase}gloss-shades-flatlay.jpg`}
            alt="K'S GLOSS shade collection"
            loading="lazy"
          />

        </div>

        <div className="gloss-collection-content">

          <p className="gloss-tagline">
            YOUR NEXT FAVOURITE IS HERE
          </p>

          <h2>Find Your Perfect Shine</h2>

          <p>
            From soft everyday shades to bold,
            beautiful colours, there's a K'S GLOSS
            for every version of you.
          </p>

          <Link
            to="/contact"
            className="gloss-button"
          >
            Explore the Collection
          </Link>

        </div>

      </section>

      {/* =================================
          BOTTOM SECTION
      ================================= */}

      <section className="gloss-bottom">

        <h2>It's Your Time to Glow!</h2>

        <p>
          Beautiful lips. Beautiful confidence.
          That's the K'S GLOSS feeling.
        </p>

        <Link
          to="/contact"
          className="gloss-button"
        >
          Shop Now
        </Link>

      </section>

    </main>
  );
}
