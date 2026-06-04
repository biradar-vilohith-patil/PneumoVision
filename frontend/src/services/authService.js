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
    const user = this.getCurrentUser();
    if (!user) throw new Error("No user logged in");

    // Live API Call to update user in the database
    const response = await axios.put(`${import.meta.env.VITE_API_URL}/auth/profile/${user.user_id}`, data, {
      headers: { Authorization: `Bearer ${this.getToken()}` }
    });

    // Update local storage with the new data (age, gender, etc)
    const updated = { ...user, ...data };
    localStorage.setItem('pv_user', JSON.stringify(updated));
    return updated;
  },

  async changePassword(oldPassword, newPassword) {
    const user = this.getCurrentUser();
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/change-password`, 
      { user_id: user.user_id, oldPassword, newPassword }, 
      { headers: { Authorization: `Bearer ${this.getToken()}` }}
    );
    return response.data;
  },

  async deleteAccount() {
    const user = this.getCurrentUser();
    await axios.delete(`${import.meta.env.VITE_API_URL}/auth/profile/${user.user_id}`, { 
      headers: { Authorization: `Bearer ${this.getToken()}` } 
    });
    this.logout();
  }
};
export default authService;
