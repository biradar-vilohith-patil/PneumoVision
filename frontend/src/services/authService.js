// Auth service: handles register, login, logout, and token storage via API calls
import axios from 'axios'

const API_BASE = '/api'

export const authService = {
  async register(userData) {
  const response = await axios.post(
`${import.meta.env.VITE_API_URL}/auth/register`,    {
      name: userData.name,
      age: Number(userData.age),
      gender: userData.gender,
      email: userData.email,
      password: userData.password,
      confirm_password: userData.confirm
    }
  )

  return response.data
},

 async login(email, password) {
  const response = await axios.post(
`${import.meta.env.VITE_API_URL}/auth/login`,    {
      email,
      password
    }
  )

  const user = {
    user_id: response.data.user_id,
    name: response.data.name,
    email: response.data.email
  }

  localStorage.setItem('pv_token', 'dummy_token')
  localStorage.setItem('pv_user', JSON.stringify(user))

  return response.data
},

  logout() {
    localStorage.removeItem('pv_token')
    localStorage.removeItem('pv_user')
  },

  getCurrentUser() {
    const user = localStorage.getItem('pv_user')
    return user ? JSON.parse(user) : null
  },

  getToken() {
    return localStorage.getItem('pv_token')
  },

  async updateProfile(data) {
    // TODO: Replace with real API call
    // Template: PUT /profile with auth header
    // const response = await axios.put(`${API_BASE}/profile`, data, {
    //   headers: { Authorization: `Bearer ${this.getToken()}` }
    // })
    // return response.data
    return new Promise((resolve) =>
      setTimeout(() => {
        const user = this.getCurrentUser()
        const updated = { ...user, ...data }
        localStorage.setItem('pv_user', JSON.stringify(updated))
        resolve(updated)
      }, 600)
    )
  },

  async changePassword(oldPassword, newPassword) {
    // TODO: Replace with real API call
    // Template: POST /change-password
    // const response = await axios.post(`${API_BASE}/change-password`, { oldPassword, newPassword }, {
    //   headers: { Authorization: `Bearer ${this.getToken()}` }
    // })
    // return response.data
    return new Promise((resolve) => setTimeout(() => resolve({ message: 'Password changed' }), 600))
  },

  async deleteAccount() {
    // TODO: Replace with real API call
    // Template: DELETE /profile with auth header
    // await axios.delete(`${API_BASE}/profile`, { headers: { Authorization: `Bearer ${this.getToken()}` } })
    // this.logout()
    return new Promise((resolve) => setTimeout(() => resolve(), 600))
  },
}

export default authService
