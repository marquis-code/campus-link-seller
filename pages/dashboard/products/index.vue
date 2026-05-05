<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-black text-dark-900 tracking-tight">Your Products</h1>
      <NuxtLink to="/dashboard/products/new" class="btn-primary flex items-center gap-2">
        <Icon name="ph:plus-bold" /> Add Product
      </NuxtLink>
    </div>

    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="space-y-4">
        <Skeleton height="200px" rounded="3xl" />
        <Skeleton width="80%" height="24px" />
        <Skeleton width="40%" height="20px" />
      </div>
    </div>

    <div v-else-if="products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="p in products" :key="p._id" class="glass-card bg-white overflow-hidden group">
        <div class="aspect-video relative overflow-hidden bg-dark-50">
          <img :src="p.images[0]" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute top-2 right-2 flex gap-1">
             <button @click="deleteProduct(p._id)" class="w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center shadow-lg"><Icon name="ph:trash-bold" /></button>
          </div>
        </div>
        <div class="p-5 space-y-3">
          <h3 class="font-bold text-dark-900 truncate">{{ p.name }}</h3>
          <div class="flex justify-between items-center font-black">
            <span class="text-lg">₦{{ p.price.toLocaleString() }}</span>
            <span class="text-emerald-600 text-sm">Earn ₦{{ p.commissionAmount.toLocaleString() }}</span>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-dark-50 text-[10px] font-black uppercase text-dark-400">
            <span>{{ p.totalSales }} Sales</span>
            <span>{{ p.status }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { products, loading, fetchMyProducts } = useFetchMyProducts()
const { deleteProduct: removeProduct } = useDeleteProduct()

const fetchData = async () => {
  await fetchMyProducts()
}

const deleteProduct = async (id) => {
  if (confirm('Delete this product?')) {
    try { 
      await removeProduct(id)
      fetchData() 
    } catch (e) { alert('Delete failed') }
  }
}
onMounted(fetchData)
</script>
