import { beforeAll, afterEach, afterAll, describe, it, expect } from 'vitest'
import { server } from '../mocks/server'
import {
  getProductos, createProducto, updateProducto,
  deleteProducto, exportCSV, importCSV
} from '../../api/productos'

beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('API — productos.js', () => {
  it('getProductos retorna la lista de productos', async () => {
    const { data } = await getProductos()
    expect(data).toHaveLength(3)
    expect(data[0]).toMatchObject({ id: 1, nombre: 'Laptop', precio: 599990 })
  })

  it('createProducto envía POST y retorna el producto creado', async () => {
    const { data } = await createProducto({ nombre: 'Monitor', precio: 249990 })
    expect(data).toMatchObject({ id: 99, nombre: 'Monitor', precio: 249990 })
  })

  it('updateProducto envía PUT con el id correcto', async () => {
    const { data } = await updateProducto(1, { nombre: 'Laptop', precio: 649990 })
    expect(data).toMatchObject({ id: 1, nombre: 'Laptop', precio: 649990 })
  })

  it('deleteProducto envía DELETE y retorna 200', async () => {
    const res = await deleteProducto(1)
    expect(res.status).toBe(200)
  })

  it('exportCSV retorna texto CSV', async () => {
    const { data } = await exportCSV()
    expect(data).toContain('Laptop,599990')
  })

  it('importCSV envía POST con texto plano', async () => {
    const res = await importCSV('Laptop,599990\nMouse,15990')
    expect(res.status).toBe(200)
  })
})
