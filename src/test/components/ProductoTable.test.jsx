import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ProductoTable from '../../components/ProductoTable'

const onEdit   = vi.fn()
const onDelete = vi.fn()

const PRODUCTOS = [
  { id: 1, nombre: 'Laptop',   precio: 599990 },
  { id: 2, nombre: 'Mouse',    precio: 15990  },
]

beforeEach(() => {
  onEdit.mockReset()
  onDelete.mockReset()
})

describe('ProductoTable — lista vacía', () => {
  it('muestra el estado vacío cuando no hay productos', () => {
    render(<ProductoTable productos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText(/No hay productos registrados/i)).toBeInTheDocument()
  })

  it('muestra el ícono de estado vacío', () => {
    render(<ProductoTable productos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('📦')).toBeInTheDocument()
  })

  it('no renderiza la tabla cuando no hay productos', () => {
    render(<ProductoTable productos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })
})

describe('ProductoTable — con productos', () => {
  it('renderiza la tabla con encabezados correctos', () => {
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('#')).toBeInTheDocument()
    expect(screen.getByText('Nombre')).toBeInTheDocument()
    expect(screen.getByText('Precio')).toBeInTheDocument()
    expect(screen.getByText('Acciones')).toBeInTheDocument()
  })

  it('muestra todos los productos en la tabla', () => {
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.getByText('Mouse')).toBeInTheDocument()
  })

  it('muestra el id de cada producto como badge', () => {
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('llama onEdit con el producto correcto al hacer click en Editar', () => {
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    const editBtns = screen.getAllByTitle('Editar')
    fireEvent.click(editBtns[0])
    expect(onEdit).toHaveBeenCalledWith(PRODUCTOS[0])
  })

  it('llama onDelete con el id correcto al confirmar eliminación', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    const deleteBtns = screen.getAllByTitle('Eliminar')
    fireEvent.click(deleteBtns[0])
    expect(onDelete).toHaveBeenCalledWith(1)
    vi.restoreAllMocks()
  })

  it('NO llama onDelete si el usuario cancela la confirmación', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    const deleteBtns = screen.getAllByTitle('Eliminar')
    fireEvent.click(deleteBtns[0])
    expect(onDelete).not.toHaveBeenCalled()
    vi.restoreAllMocks()
  })

  it('muestra el mensaje correcto en el confirm de eliminación', () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    fireEvent.click(screen.getAllByTitle('Eliminar')[0])
    expect(confirmSpy).toHaveBeenCalledWith('¿Eliminar Laptop?')
    vi.restoreAllMocks()
  })

  it('renderiza el número correcto de filas', () => {
    render(<ProductoTable productos={PRODUCTOS} onEdit={onEdit} onDelete={onDelete} />)
    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(3)
  })
})
