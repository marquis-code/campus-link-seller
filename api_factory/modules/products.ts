import { GATEWAY_ENDPOINT, GATEWAY_ENDPOINT_WITH_AUTH_FORM_DATA, GATEWAY_ENDPOINT_WITH_AUTH } from "../axios.config";

export const products_api = {
  getMyProducts: () => {
    return GATEWAY_ENDPOINT_WITH_AUTH.get("/products/seller");
  },
  createProduct: (data: any) => {
    return GATEWAY_ENDPOINT_WITH_AUTH.post("/products", data);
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
};
