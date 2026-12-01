import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { HeroBanner } from '../components/HeroBanner';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { BestsellersSection } from '../components/BestsellersSection';
import { BlackFridayPicksSection } from '../components/BlackFridayPicksSection';
import { ChristmasCollectionSection } from '../components/ChristmasCollectionSection';
import { PromotionalBanner } from '../components/PromotionalBanner';
import { TrustFeatures } from '../components/TrustFeatures';
import { CustomerReviews } from '../components/CustomerReviews';
import { Newsletter } from '../components/Newsletter';

export const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [prodRes, revRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/reviews')
      ]);
      const prodData = await prodRes.json();
      const revData = await revRes.json();
      setProducts(prodData);
      setReviews(revData);
    } catch (err) {
      console.error("Error loading home data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <SEO 
        title="THE DEAL DISTRICT — Big Deals. Better Living. | Pakistan's Premier Online Store"
        description="Shop 50+ curated products across electronics, winter fashion, beauty, home essentials & Christmas gifts in Pakistan. Pay securely with EasyPaisa, JazzCash & Card with fast delivery from Lahore."
        canonical="https://thedealdistrict.pk/"
      />

      {/* C. Hero banner */}
      <HeroBanner />

      {/* D. Featured categories */}
      <FeaturedCategories />

      {/* E. Bestselling products */}
      <BestsellersSection products={products} />

      {/* F. Black Friday collection */}
      <BlackFridayPicksSection products={products} />

      {/* G. Christmas gift collection */}
      <ChristmasCollectionSection products={products} />

      {/* H. Promotional banner */}
      <PromotionalBanner />

      {/* I. Why shop with us? */}
      <TrustFeatures />

      {/* J. Customer reviews */}
      <CustomerReviews reviews={reviews} onReviewAdded={fetchData} />

      {/* K. Newsletter subscription */}
      <Newsletter />
    </div>
  );
};
