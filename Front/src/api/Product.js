const BASE_URL = "http://localhost:8000/api";

export const fetchProducts = async () => {
  const res = await fetch(`${BASE_URL}/menu`);
  if (!res.ok) throw new Error(`oops ${res.status}! Failed to fetch all products`);  
  const data = await res.json();
  return data;
};

export const fetchProduct = async (slug) => {
  const res = await fetch(`${BASE_URL}/products/${slug}`);
  if (!res.ok) throw new Error(`oops ${res.status}! Failed to fetch all products`);  
  const data = await res.json();
  return data;
};
