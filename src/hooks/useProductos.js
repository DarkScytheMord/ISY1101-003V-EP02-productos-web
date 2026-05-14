import { useState, useEffect, useCallback } from 'react'
import {
  getProductos, createProducto, updateProducto,
  deleteProducto, exportCSV, importCSV
} from '../api/productos'

export function useProductos() {
  const [productos,  setProductos]  = useState([])
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [success,  setSuccess]  = useState(null)

  const notify = (msg, isError = false) => {
    if (isError) { setError(msg);   setTimeout(() => setError(null),   4000) }
    else         { setSuccess(msg); setTimeout(() => setSuccess(null), 3000) }
  }

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getProductos()
      setProductos(data)
    } catch {
      notify('Error al cargar productos', true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const crear = async (producto) => {
    try {
      await createProducto(producto)
      notify('Producto creado correctamente')
      load()
      return true
    } catch {
      notify('Error al crear producto', true)
      return false
    }
  }

  const actualizar = async (id, producto) => {
    try {
      await updateProducto(id, producto)
      notify('Producto actualizado correctamente')
      load()
      return true
    } catch {
      notify('Error al actualizar producto', true)
      return false
    }
  }

  const eliminar = async (id) => {
    try {
      await deleteProducto(id)
      notify('Producto eliminado')
      load()
    } catch {
      notify('Error al eliminar producto', true)
    }
  }

  const exportar = async () => {
    try {
      const { data } = await exportCSV()
      const blob = new Blob([data], { type: 'text/csv' })
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href = url; a.download = 'productos.csv'; a.click()
      URL.revokeObjectURL(url)
      notify('CSV exportado')
    } catch {
      notify('Error al exportar', true)
    }
  }

  const importar = async (csvText) => {
    try {
      await importCSV(csvText)
      notify('CSV importado correctamente')
      load()
      return true
    } catch {
      notify('Error al importar CSV', true)
      return false
    }
  }

  return { productos, loading, error, success, crear, actualizar, eliminar, exportar, importar, reload: load }
}
