import axios from 'axios'

const api = axios.create({ baseURL: `/productos` })

export const getProductos   = ()           => api.get('')
export const createProducto = (data)       => api.post('', data)
export const updateProducto = (id, data)   => api.put(`/${id}`, data)
export const deleteProducto = (id)         => api.delete(`/${id}`)
export const exportCSV    = ()           => api.get('/export', { responseType: 'text' })
export const importCSV    = (csvText)    => api.post('/import', csvText, {
  headers: { 'Content-Type': 'text/plain' }
})
