import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data.products;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getSingleProduct = async (id:string) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};