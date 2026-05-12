import { GATEWAY_ENDPOINT, GATEWAY_ENDPOINT_WITH_AUTH_FORM_DATA, GATEWAY_ENDPOINT_WITH_AUTH } from "../axios.config";

export const products_api = {
  getMyProducts: () => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get("/products/seller/mine");
  },
  getProduct: (id: string) => {
    return GATEWAY_ENDPOINT.get(`/products/${id}`);
  },
  createProduct: (data: any) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post("/products", data);
  },
  updateProduct: (id: string, data: any) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.patch(`/products/${id}`, data);
  },
  deleteProduct: (id: string) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.delete(`/products/${id}`);
  },
  getCategories: () => {
    return GATEWAY_ENDPOINT.get("/categories");
  },
  getCampuses: () => {
    return GATEWAY_ENDPOINT.get("/campuses");
  },
  uploadImage: (formData: FormData) => {
    return GATEWAY_ENDPOINT_WITH_AUTH_FORM_DATA.post("/upload/single", formData);
  },
  uploadMultipleImages: (formData: FormData) => {
    return GATEWAY_ENDPOINT_WITH_AUTH_FORM_DATA.post("/upload/multiple", formData);
  },
  uploadAvatar: (formData: FormData) => {
    return GATEWAY_ENDPOINT_WITH_AUTH_FORM_DATA.post("/upload/avatar", formData);
  },
};
