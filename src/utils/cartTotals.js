export const calculateCartTotals = (cartItems) => {
  const pricePerItemUSD = 57;

  const subtotalUSD = cartItems.length * pricePerItemUSD;
  const discountUSD = subtotalUSD * 0.08;
  const taxUSD = cartItems.length > 0 ? 17.99 : 0;
  const totalUSD = subtotalUSD - discountUSD + taxUSD;

  return {
    subtotalUSD,
    discountUSD,
    taxUSD,
    totalUSD
  };
};
