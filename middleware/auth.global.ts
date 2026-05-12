export default defineNuxtRouteMiddleware((to) => {
  // Aggressive fix: Redirect referral links incorrectly pointing to the seller app
  if (to.path.startsWith('/p/')) {
    return navigateTo(`http://localhost:3002${to.fullPath}`, { external: true })
  }

  const { token } = useUser()
  
  // Paths that are always public (like the landing page)
  const publicPaths = ['/']
  
  // Paths that only unauthenticated users should access (like login, signup)
  const authPaths = ['/login', '/signup']
  
  // Prefixes for public pages (academy, help center, legal docs)
  const publicPrefixes = ['/resources', '/legal']
  
  const isPublicPath = publicPaths.includes(to.path)
  const isAuthPath = authPaths.includes(to.path)
  const isPublicPrefix = publicPrefixes.some(prefix => 
    to.path === prefix || to.path.startsWith(prefix + '/')
  )
  
  const isPublic = isPublicPath || isAuthPath || isPublicPrefix

  // Redirect to dashboard if already logged in and trying to access auth-only pages
  if (token.value && isAuthPath) {
    return navigateTo('/dashboard')
  }

  // Redirect to login if not logged in and trying to access protected pages
  // Note: the landing page (/) is now in publicPaths, so it won't redirect to login
  if (!token.value && !isPublic) {
    return navigateTo('/login')
  }
})
