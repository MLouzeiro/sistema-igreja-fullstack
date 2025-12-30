import { useState, useEffect } from 'react'

export default function Membros() {
  const [membros, setMembros] = useState([])
  const [mostrandoFormulario, setMostrandoFormulario] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    cargo: '',
    telefone: '',
    email: ''
  })
  const [editandoId, setEditandoId] = useState(null)
  const [loading, setLoading] = useState(false)

  // ✅ 1. CARREGA do BACKEND API
  useEffect(() => {
    carregarMembros()
  }, [])

  const carregarMembros = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:3001/api/membros')
      const data = await response.json()
      setMembros(data)
    } catch (error) {
      console.error('Erro ao carregar membros:', error)
      alert('Erro ao conectar com servidor. Verifique se backend está rodando.')
    } finally {
      setLoading(false)
    }
  }

  // ✅ 2. SALVAR (POST/PUT) no BACKEND
  const salvarMembro = async () => {
    if (!formData.nome.trim() || !formData.telefone.trim()) {
      alert('Nome e telefone são obrigatórios!')
      return
    }

    try {
      setLoading(true)
      if (editandoId) {
        // Editar (PUT)
        await fetch(`http://localhost:3001/api/membros/${editandoId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
      } else {
        // Novo (POST)
        await fetch('http://localhost:3001/api/membros', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
      }
      
      // Recarrega lista do backend
      await carregarMembros()
      
      // Reset formulário
      setFormData({ nome: '', cargo: '', telefone: '', email: '' })
      setMostrandoFormulario(false)
      setEditandoId(null)
    } catch (error) {
      console.error('Erro ao salvar:', error)
      alert('Erro ao salvar membro!')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const editarMembro = (membro) => {
    setFormData({
      nome: membro.nome || '',
      cargo: membro.cargo || '',
      telefone: membro.telefone || '',
      email: membro.email || ''
    })
    setEditandoId(membro.id)
    setMostrandoFormulario(true)
  }

  const removerMembro = async (id) => {
    if (confirm('Remover este membro permanentemente?')) {
      try {
        await fetch(`http://localhost:3001/api/membros/${id}`, {
          method: 'DELETE'
        })
        // Recarrega lista
        await carregarMembros()
      } catch (error) {
        console.error('Erro ao remover:', error)
        alert('Erro ao remover membro!')
      }
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>👥 Gestão de Membros</h1>
          <div className="stats">
            Total: <strong>{loading ? 'Carregando...' : membros.length}</strong> membros cadastrados
          </div>
        </div>
        {!mostrandoFormulario && (
          <button 
            className="add-btn" 
            onClick={() => setMostrandoFormulario(true)}
            disabled={loading}
          >
            ➕ Novo Membro
          </button>
        )}
      </div>

      {mostrandoFormulario && (
        <div className="form-container">
          <h2>{editandoId ? '✏️ Editar Membro' : '👤 Novo Membro'}</h2>
          <div className="form-grid">
            <input
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              placeholder="Nome completo *"
              disabled={loading}
            />
            <input
              name="cargo"
              value={formData.cargo}
              onChange={handleInputChange}
              placeholder="Cargo (Diácono, Cooperador...)"
              disabled={loading}
            />
            <input
              name="telefone"
              value={formData.telefone}
              onChange={handleInputChange}
              placeholder="(98) 99999-9999 *"
              disabled={loading}
            />
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="email@exemplo.com"
              disabled={loading}
            />
          </div>
          <div className="form-actions">
            <button 
              onClick={salvarMembro} 
              className="save-btn"
              disabled={loading}
            >
              💾 {loading ? 'Salvando...' : (editandoId ? 'Atualizar' : 'Salvar')}
            </button>
            <button 
              onClick={() => {
                setMostrandoFormulario(false)
                setEditandoId(null)
                setFormData({ nome: '', cargo: '', telefone: '', email: '' })
              }} 
              className="cancel-btn"
              disabled={loading}
            >
              ❌ Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="membros-grid">
        {loading ? (
          <div className="empty-state">🔄 Carregando membros...</div>
        ) : membros.length === 0 ? (
          <div className="empty-state">
            <p>🙏 Cadastre o primeiro membro da igreja!</p>
          </div>
        ) : (
          membros.map(membro => (
            <div key={membro.id} className="membro-card">
              <div className="membro-info">
                <h3>{membro.nome}</h3>
                {membro.cargo && <p><strong>Cargo:</strong> {membro.cargo}</p>}
                <p><strong>📞</strong> {membro.telefone}</p>
                {membro.email && <p><strong>✉️</strong> {membro.email}</p>}
              </div>
              <div className="membro-actions">
                <button 
                  onClick={() => editarMembro(membro)}
                  className="edit-btn"
                  title="Editar membro"
                  disabled={loading}
                >
                  ✏️
                </button>
                <button 
                  onClick={() => removerMembro(membro.id)}
                  className="delete-btn"
                  title="Remover membro"
                  disabled={loading}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
