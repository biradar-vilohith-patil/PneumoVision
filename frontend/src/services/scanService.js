// Scan service: handles image upload, AI prediction, history fetching, and report download
import axios from 'axios'
import authService from './authService'

const API_BASE = '/api'

function authHeaders() {
  return { Authorization: `Bearer ${authService.getToken()}` }
}

export const scanService = {
  async uploadAndPredict(imageFile) {
  const user = authService.getCurrentUser()

  const formData = new FormData()

  formData.append('user_id', user.user_id)
  formData.append('file', imageFile)

  const response = await axios.post(
    'http://localhost:8000/predict/',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  )

  return {
    id: Date.now(),
  ...response.data,
  image_url: URL.createObjectURL(imageFile),

  explanation:
    response.data.prediction === 'PNEUMONIA'
      ? 'The model detected lung patterns associated with pneumonia. Clinical review is recommended.'
      : 'No significant pneumonia-related abnormalities were detected in the uploaded X-ray.',
}
  },

  async getHistory() {
  const user = authService.getCurrentUser()

  const response = await axios.get(
    `http://localhost:8000/history/${user.user_id}`
  )

  return response.data.history
},

  async deleteScan(id) {
    // TODO: Replace with real API call
    // Template: DELETE /history/{id} with auth header
    // await axios.delete(`${API_BASE}/history/${id}`, { headers: authHeaders() })
    return new Promise((resolve) => setTimeout(() => resolve(), 400))
  },

  async downloadReport(scanId) {
    // TODO: Replace with real API call
    // Template: GET /report/{id} as blob for PDF download
    // const response = await axios.get(`${API_BASE}/report/${scanId}`, {
    //   headers: authHeaders(),
    //   responseType: 'blob'
    // })
    // const url = window.URL.createObjectURL(new Blob([response.data]))
    // const link = document.createElement('a')
    // link.href = url
    // link.setAttribute('download', `pneumovision_report_${scanId}.pdf`)
    // document.body.appendChild(link)
    // link.click()
    // link.remove()
    return new Promise((resolve) => setTimeout(() => resolve(), 300))
  },

  async getStats() {
    // TODO: Replace with real API call
    // Template: GET /stats with auth header
    // const response = await axios.get(`${API_BASE}/stats`, { headers: authHeaders() })
    // return response.data
    return new Promise((resolve) =>
      setTimeout(() => {
        resolve({
          total_scans: 5,
          pneumonia_cases: 2,
          normal_cases: 3,
          latest_prediction: 'Pneumonia',
        })
      }, 500)
    )
  },
}

export default scanService
