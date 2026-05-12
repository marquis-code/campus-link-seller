<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ToastContainer />
    <ConfirmModal />
    <ChatWidget />
  </div>
</template>

<script setup>
const { fetchUser } = useAuth()

onMounted(() => {
  fetchUser()
})
</script>

<style>
body {
    font-family: 'Inter', 'Onest', sans-serif;
}
</style>