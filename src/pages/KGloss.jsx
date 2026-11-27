
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { supabase } from "../lib/supabase";
import "../App.css";
import "./KGloss.css";

const imageBase = `${import.meta.env.BASE_URL}gloss/`;

const modelImages = [
  {
    src: "gloss-model-nude.jpg",
    alt: "K'S GLOSS nude shade model",
  },
  {
    src: "gloss-model-shimmer.jpg",
    alt: "K'S GLOSS shimmer shade model",
  },
  {
    src: "gloss-model-brown.jpg",
    alt: "K'S GLOSS brown shade model",
  },
  {
    src: "gloss-model-pink.jpg",
    alt: "K'S GLOSS pink shade model",
  },
];

export default function Gloss() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // AUTOMATIC MODEL SLIDESHOW
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((previous) =>
        (previous + 1) % modelImages.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // LOAD GLOSS PRODUCTS FROM SUPABASE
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
        setError("Could not load gloss products. Please try again.");
        console.error("Gloss products error:", error);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    loadGlossProducts();
  }, []);

  // FORMAT PRICE
  const formatPrice = (price) => {
    return `₦${Number(price || 0).toLocaleString("en-NG")}`;
  };

  // PRODUCT IMAGE
  const getProductImage = (imageUrl) => {
    if (!imageUrl) return "";

    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }

    return `${import.meta.env.BASE_URL}${imageUrl.replace(/^\/+/, "")}`;
  };

  // SLIDESHOW CONTROLS
  const nextSlide = () => {
    setActiveSlide((previous) =>
      (previous + 1) % modelImages.length
    );
  };

  const previousSlide = () => {
    setActiveSlide((previous) =>
      (previous - 1 + modelImages.length) % modelImages.length
    );
  };

  return (
    <main className="gloss-page">

      {/* HERO SECTION */}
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

          <Link to="/contact" className="gloss-button">
            Shop K'S GLOSS
          </Link>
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

      {/* INTRODUCTION */}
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

      {/* PRODUCT COLLECTION */}
      <section className="gloss-products-section">

        <div className="gloss-products-heading">
          <p className="gloss-tagline">THE COLLECTION</p>
          <h2>Find Your Perfect Gloss</h2>
          <p>
            Beautiful shades. Beautiful shine.
            Made for every version of you.
          </p>
        </div>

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

          <div className="gloss-gallery">

            {products.map((product) => (

              <article
                className="gloss-card"
                key={product.id}
              >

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

                <div className="gloss-card-info">

                  <span className="gloss-product-type">
                    {product.category === "kays_gloss_color_change"
                      ? "COLOUR CHANGE GLOSS"
                      : "K'S GLOSS"}
                  </span>

                  <h3>{product.name}</h3>

                  {product.description && (
                    <p>{product.description}</p>
                  )}

                  <strong className="gloss-product-price">
                    {formatPrice(product.price)}
                  </strong>

                  <span
                    className={
                      product.in_stock
                        ? "gloss-stock available"
                        : "gloss-stock unavailable"
                    }
                  >
                    {product.in_stock
                      ? "In Stock"
                      : "Currently Unavailable"}
                  </span>

                  <Link
                    to="/contact"
                    className="gloss-product-button"
                  >
                    Order Now
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

      {/* COLLECTION DISPLAY */}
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

          <Link to="/contact" className="gloss-button">
            Explore the Collection
          </Link>

        </div>

      </section>

      {/* BOTTOM SECTION */}
      <section className="gloss-bottom">

        <h2>It's Your Time to Glow!</h2>

        <p>
          Beautiful lips. Beautiful confidence.
          That's the K'S GLOSS feeling.
        </p>

        <Link to="/contact" className="gloss-button">
          Shop Now
        </Link>

      </section>

    </main>
  );
}
