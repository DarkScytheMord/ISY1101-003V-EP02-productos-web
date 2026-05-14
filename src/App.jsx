import { useState } from 'react'
import { useProductos } from './hooks/useProductos'
import ProductoForm  from './components/ProductoForm'
import ProductoTable from './components/ProductoTable'
import CsvPanel    from './components/CsvPanel'

export default function App() {
  const {
    productos, loading, error, success,
    crear, actualizar, eliminar, exportar, importar
  } = useProductos()

  const [editing, setEditing] = useState(null)

  const handleSubmit = async (form) => {
    if (editing) {
      const ok = await actualizar(editing.id, form)
      if (ok) setEditing(null)
      return ok
    }
    return crear(form)
  }

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>📦 Gestión de Productos</h1>
        <p>Sistema CRUD — Spring Boot + PostgreSQL + React</p>
      </header>

      {error   && <div className="alert alert-error">⚠️ {error}</div>}
      {success && <div className="alert alert-success">✅ {success}</div>}

      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-num">{productos.length}</div>
          <div className="stat-label">Total productos</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">
            {productos.length > 0
              ? `$${Math.round(productos.reduce((sum, a) => sum + (a.precio || 0), 0)).toLocaleString()}`
              : '$0'}
          </div>
          <div className="stat-label">Valor total</div>
        </div>
      </div>

      <ProductoForm
        editing={editing}
        onSubmit={handleSubmit}
        onCancel={() => setEditing(null)}
      />

      <CsvPanel onExport={exportar} onImport={importar} />

      <div className="card">
        <div className="card-title">
          📋 Lista de productos
          {loading && <span style={{ fontSize: '.8rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            Cargando...
          </span>}
        </div>

        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : (
          <ProductoTable
            productos={productos}
            onEdit={setEditing}
            onDelete={eliminar}
          />
        )}
      </div>

      <footer style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '.8rem', marginTop: '1rem' }}>
        API: <code>{import.meta.env.VITE_API_URL || 'http://localhost:8080'}/productos</code>
      </footer>
    </div>
  )
}
