export const mapProductToCartItem = (product, selectedColors, selectedSizes) => {
    return {
      id: product.id,
      name: product.title,
      details: product.description,
      quantity: 1,
      priceUSD: product.price,
      color: selectedColors[0] || product.colors?.[0],
      size: selectedSizes[0] || product.sizes?.[0],
      colors: product.colors || [],
      sizes: product.sizes || [],
      image: product.image,
    };
  };