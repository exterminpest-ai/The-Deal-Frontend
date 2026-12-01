import { useEffect } from 'react';

/**
 * Reusable SEO component for dynamic head metadata and Schema.org JSON-LD structured data.
 */
export default function SEO({
  title = "THE DEAL DISTRICT — Big Deals. Better Living.",
  description = "Shop Pakistan's premier online store for authentic electronics, winter fashion, beauty essentials, home decor, and curated gifts with EasyPaisa, JazzCash & Card payments.",
  keywords = "The Deal District, online shopping Pakistan, smartwatches Lahore, winter hoodies, beauty products Pakistan, home decor, EasyPaisa, JazzCash ecommerce",
  canonical = "https://thedealdistrict.pk/",
  ogType = "website",
  ogImage = "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&h=630&q=85",
  noindex = false,
  schemas = []
}) {
  useEffect(() => {
    // 1. Title
    const fullTitle = title.includes("THE DEAL DISTRICT") ? title : `${title} | THE DEAL DISTRICT`;
    document.title = fullTitle;

    // Helper to set or update meta tag
    const setMeta = (name, content, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content || '');
    };

    // 2. Standard Meta
    setMeta('description', description);
    setMeta('keywords', keywords);
    setMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large');

    // 3. Open Graph
    setMeta('og:title', fullTitle, true);
    setMeta('og:description', description, true);
    setMeta('og:type', ogType, true);
    setMeta('og:url', canonical, true);
    setMeta('og:image', ogImage, true);
    setMeta('og:site_name', 'THE DEAL DISTRICT', true);

    // 4. Twitter Card
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    // 6. JSON-LD Schemas injection
    const existingDynamicScript = document.getElementById('dynamic-page-schema');
    if (existingDynamicScript) {
      existingDynamicScript.remove();
    }

    if (schemas && schemas.length > 0) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-schema';
      script.type = 'application/ld+json';
      
      const schemaData = schemas.length === 1 
        ? schemas[0] 
        : {
            "@context": "https://schema.org",
            "@graph": schemas
          };

      script.textContent = JSON.stringify(schemaData);
      document.head.appendChild(script);
    }

    return () => {
      const dynamicScript = document.getElementById('dynamic-page-schema');
      if (dynamicScript) dynamicScript.remove();
    };
  }, [title, description, keywords, canonical, ogType, ogImage, noindex, schemas]);

  return null;
}
