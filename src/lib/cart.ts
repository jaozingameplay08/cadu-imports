export type PricedCartItem = {
  quantity: number;
  product: { price: number };
};

export function calculateCartTotal(items: PricedCartItem[]) {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

export function calculateCartCount(items: { quantity: number }[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}
