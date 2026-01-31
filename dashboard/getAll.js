// API URL
const API_URL = 'https://api.escuelajs.co/api/v1/products';

/**
 * Lấy tất cả sản phẩm từ API
 * @returns {Promise<Array>} Mảng chứa tất cả sản phẩm
 */
async function getAll() {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

// Export hàm
module.exports = { getAll };

// Hoặc nếu sử dụng ES6 modules
// export { getAll };
