import { computed } from "vue";

export const useProducts = () => {
  const { products, fetchProducts, loading: fetchLoading } = useFetchProducts();
  const { product, fetchProduct, loading: detailLoading } = useFetchProduct();
  const { products: myProducts, fetchMyProducts, loading: myLoading } = useFetchMyProducts();
  const { categories, fetchCategories } = useFetchCategories();
  const { campuses, fetchCampuses } = useFetchCampuses();
  const { addProduct, loading: addLoading } = useAddProduct();
  const { uploadImage, loading: uploadLoading } = useUploadImage();
  const { deleteProduct, loading: deleteLoading } = useDeleteProduct();

  return {
    products,
    product,
    myProducts,
    categories,
    campuses,
    fetchProducts,
    fetchProduct,
    fetchMyProducts,
    fetchCategories,
    fetchCampuses,
    addProduct,
    uploadImage,
    deleteProduct,
    loading: computed(() => 
      fetchLoading.value || 
      detailLoading.value || 
      myLoading.value || 
      addLoading.value || 
      uploadLoading.value || 
      deleteLoading.value
    ),
  };
};
