import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ProductoForm from '../../components/ProductoForm'

const onSubmit = vi.fn()
const onCancel = vi.fn()

beforeEach(() => {
  onSubmit.mockReset()
  onCancel.mockReset()
})

describe('ProductoForm — modo creación (editing=null)', () => {
  it('muestra el título "Nuevo producto"', () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Nuevo producto/i)).toBeInTheDocument()
  })

  it('muestra los campos nombre y precio vacíos', () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByLabelText(/nombre/i)).toHaveValue('')
    expect(screen.getByLabelText(/precio/i)).toHaveValue(null)
  })

  it('no muestra el botón Cancelar en modo creación', () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.queryByText(/cancelar/i)).not.toBeInTheDocument()
  })

  it('actualiza el campo nombre al escribir', async () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    const input = screen.getByLabelText(/nombre/i)
    await userEvent.type(input, 'Laptop')
    expect(input).toHaveValue('Laptop')
  })

  it('actualiza el campo precio al escribir', async () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    const input = screen.getByLabelText(/precio/i)
    await userEvent.type(input, '599990')
    expect(input).toHaveValue(599990)
  })

  it('llama onSubmit con los datos correctos al enviar', async () => {
    onSubmit.mockResolvedValue(true)
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Laptop')
    await userEvent.type(screen.getByLabelText(/precio/i), '599990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ nombre: 'Laptop', precio: 599990 })
    })
  })

  it('limpia el formulario después de un submit exitoso', async () => {
    onSubmit.mockResolvedValue(true)
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Laptop')
    await userEvent.type(screen.getByLabelText(/precio/i), '599990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/nombre/i)).toHaveValue('')
      expect(screen.getByLabelText(/precio/i)).toHaveValue(null)
    })
  })

  it('NO llama onSubmit si nombre está vacío', async () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/precio/i), '599990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('NO llama onSubmit si precio está vacío', async () => {
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Laptop')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('NO limpia el formulario si onSubmit retorna false', async () => {
    onSubmit.mockResolvedValue(false)
    render(<ProductoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Laptop')
    await userEvent.type(screen.getByLabelText(/precio/i), '599990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/nombre/i)).toHaveValue('Laptop')
    })
  })
})

describe('ProductoForm — modo edición (editing != null)', () => {
  const producto = { id: 1, nombre: 'Mouse', precio: 15990 }

  it('muestra el título "Editar producto"', () => {
    render(<ProductoForm editing={producto} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Editar producto/i)).toBeInTheDocument()
  })

  it('precarga los campos con los datos del producto', () => {
    render(<ProductoForm editing={producto} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByLabelText(/nombre/i)).toHaveValue('Mouse')
    expect(screen.getByLabelText(/precio/i)).toHaveValue(15990)
  })

  it('muestra el botón Cancelar en modo edición', () => {
    render(<ProductoForm editing={producto} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/cancelar/i)).toBeInTheDocument()
  })

  it('llama onCancel al hacer click en Cancelar', async () => {
    render(<ProductoForm editing={producto} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.click(screen.getByText(/cancelar/i))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('llama onSubmit con los datos actualizados', async () => {
    onSubmit.mockResolvedValue(true)
    render(<ProductoForm editing={producto} onSubmit={onSubmit} onCancel={onCancel} />)
    const nombreInput = screen.getByLabelText(/nombre/i)
    await userEvent.clear(nombreInput)
    await userEvent.type(nombreInput, 'Mouse Pro')
    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ nombre: 'Mouse Pro', precio: 15990 })
    })
  })

  it('NO limpia el formulario después de editar (editing sigue activo)', async () => {
    onSubmit.mockResolvedValue(true)
    render(<ProductoForm editing={producto} onSubmit={onSubmit} onCancel={onCancel} />)
    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/nombre/i)).toHaveValue('Mouse')
    })
  })
})
