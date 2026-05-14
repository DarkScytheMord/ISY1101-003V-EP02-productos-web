import { http, HttpResponse } from 'msw'

export const PRODUCTOS = [
  { id: 1, nombre: 'Laptop',   precio: 599990 },
  { id: 2, nombre: 'Mouse',    precio: 15990  },
  { id: 3, nombre: 'Teclado',  precio: 25990  },
]

export const handlers = [
  http.get('/productos',           () => HttpResponse.json(PRODUCTOS)),
  http.post('/productos',          async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: 99, ...body }, { status: 200 })
  }),
  http.put('/productos/:id',       async ({ params, request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: Number(params.id), ...body })
  }),
  http.delete('/productos/:id',    () => new HttpResponse(null, { status: 200 })),
  http.get('/productos/export',    () =>
    new HttpResponse('Laptop,599990\nMouse,15990', {
      headers: { 'Content-Type': 'text/plain' }
    })
  ),
  http.post('/productos/import',   () => new HttpResponse(null, { status: 200 })),
]
