
export const isAuthenticated = () => {
  const userRole = localStorage.getItem('userRole')
  const userEmail = localStorage.getItem('userEmail')
  return !!(userRole && userEmail)
}

export const isAdmin = () => {
  return localStorage.getItem('userRole') === 'ADMIN'
}

export const isCustomer = () => {
  return localStorage.getItem('userRole') === 'CUSTOMER'
}

export const getAuthHeaders = () => {
  const email = localStorage.getItem('userEmail')
  const password = localStorage.getItem('userPassword')
  
  if (email && password) {
    const token = btoa(`${email}:${password}`)
    return {
      'Authorization': `Basic ${token}`,
      'Content-Type': 'application/json'
    }
  }
  
  return {
    'Content-Type': 'application/json'
  }
}

export const logout = () => {
  localStorage.removeItem('userRole')
  localStorage.removeItem('userEmail')
  localStorage.removeItem('userPassword')
  window.location.href = '/login'
}
