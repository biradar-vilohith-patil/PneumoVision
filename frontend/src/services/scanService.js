// Scan service: handles image upload, AI prediction, history fetching, and report download
import axios from 'axios';
import authService from './authService';

// Helper function to keep URL construction clean
const getBaseUrl = () => import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = authService.getToken();
  // Ensure we don't return "Bearer null" if logged out
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const scanService = {
  async uploadAndPredict(imageFile) {
    try {
      const user = authService.getCurrentUser();
      if (!user || !user.user_id) throw new Error("User authentication required.");

      const formData = new FormData();
      formData.append('user_id', user.user_id);
      formData.append('file', imageFile);

      const response = await axios.post(
        `${getBaseUrl()}/predict/`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...authHeaders() // Inject token if your backend requires it for uploads
          }
        }
      );

      return {
        id: Date.now(),
        ...response.data,
        image_url: URL.createObjectURL(imageFile),
        explanation: response.data.prediction === 'PNEUMONIA'
          ? 'The model detected lung patterns associated with pneumonia. Clinical review is recommended.'
          : 'No significant pneumonia-related abnormalities were detected in the uploaded X-ray.',
      };
    } catch (error) {
      console.error("Upload Error:", error);
      throw error.response?.data?.detail || error.message || "Failed to process scan.";
    }
  },

  async getHistory() {
    try {
      const user = authService.getCurrentUser();
      if (!user || !user.user_id) throw new Error("User authentication required.");

      const response = await axios.get(
        `${getBaseUrl()}/history/${user.user_id}`,
        { headers: authHeaders() }
      );

      return response.data.history || [];
    } catch (error) {
      console.error("History fetch error:", error);
      throw error.response?.data?.detail || error.message || "Failed to load scan history.";
    }
  },

  // --- BROUGHT TO LIFE ---
  async deleteScan(id) {
    try {
      await axios.delete(`${getBaseUrl()}/history/${id}`, { 
        headers: authHeaders() 
      });
      return true;
    } catch (error) {
      console.error("Delete Error:", error);
      throw error.response?.data?.detail || error.message || "Failed to delete the scan.";
    }
  },

  // --- BROUGHT TO LIFE ---
  async downloadReport(scanId) {
    try {
      const response = await axios.get(`${getBaseUrl()}/report/${scanId}`, {
        headers: authHeaders(),
        responseType: 'blob' // CRITICAL: Tells Axios to expect binary file data, not JSON
      });
      
      // Create a temporary local URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      
      // Programmatically trigger the download
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `pneumovision_report_${scanId}.pdf`);
      document.body.appendChild(link);
      link.click();
      
      // Cleanup the DOM and clear browser memory
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.error("Download Error:", error);
      throw error.response?.data?.detail || error.message || "Failed to download the report.";
    }
  },

  // --- BROUGHT TO LIFE ---
  async getStats() {
    try {
      const response = await axios.get(`${getBaseUrl()}/stats`, { 
        headers: authHeaders() 
      });
      return response.data;
    } catch (error) {
      console.error("Stats fetch error:", error);
      
      // Fallback object so the Dashboard UI doesn't crash if the backend endpoint fails
      return {
        total_scans: 0,
        pneumonia_cases: 0,
        normal_cases: 0,
        latest_prediction: 'N/A',
      };
    }
  },
};

export default scanService;
