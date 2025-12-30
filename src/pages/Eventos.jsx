import { useState, useEffect } from 'react'

export default function Eventos() {
  const [eventos, setEventos] = useState([])
  const [mostrandoFormulario, setMostrandoFormulario] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    data: '',
    hora: '',
    local: ''
  })
  const [editandoId, setEditandoId] = useState(null)

  // Carrega eventos
  useEffect(() => {
    try {
      const saved = localStorage.getItem('eventosIgreja')
      if (saved) setEventos(JSON.parse(saved))
    } catch (e) {
      console.error('Erro ao carregar eventos:', e)
    }
  }, [])

  // Salva eventos
  useEffect(() => {
    localStorage.setItem('eventosIgreja', JSON.stringify(eventos))
  }, [eventos])

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const salvarEvento = () => {
    if (!formData.nome.trim() || !formData.data) {
      alert('Nome e data são obrigatórios!')
      return
    }

    if (editandoId) {
      setEventos(eventos.map(e => 
        e.id === editandoId ? { ...formData, id: editandoId } : e
      ))
    } else {
      setEventos([...eventos, { 
        ...formData, 
        id: Date.now(),
        nome: formData.nome.trim()
      }])
    }
    
    setFormData({ nome: '', data: '', hora: '', local: '' })
    setMostrandoFormulario(false)
    setEditandoId(null)
  }

  const editarEvento = (evento) => {
    setFormData(evento)
    setEditandoId(evento.id)
    setMostrandoFormulario(true)
  }

  const removerEvento = (id) => {
    if (confirm('Cancelar este evento?')) {
      setEventos(eventos.filter(e => e.id !== id))
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>📅 Gestão de Eventos</h1>
          <div className="stats">
            Total: <strong>{eventos.length}</strong> eventos programados
          </div>
        </div>
        {!mostrandoFormulario && (
          <button className="add-btn" onClick={() => setMostrandoFormulario(true)}>
            ➕ Novo Evento
          </button>
        )}
      </div>

      {mostrandoFormulario && (
        <div className="form-container">
          <h2>{editandoId ? '✏️ Editar' : '📅 Novo'} Evento</h2>
          <div className="form-grid">
            <input
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              placeholder="Nome do evento *"
            />
            <input
              name="data"
              type="date"
              value={formData.data}
              onChange={handleInputChange}
              required
            />
            <input
              name="hora"
              type="time"
              value={formData.hora}
              onChange={handleInputChange}
            />
            <input
              name="local"
              value={formData.local}
              onChange={handleInputChange}
              placeholder="Local (ex: Templo Central)"
            />
          </div>
          <div className="form-actions">
            <button onClick={salvarEvento} className="save-btn">
              💾 {editandoId ? 'Atualizar' : 'Salvar'}
            </button>
            <button onClick={() => {
              setMostrandoFormulario(false)
              setEditandoId(null)
              setFormData({ nome: '', data: '', hora: '', local: '' })
            }} className="cancel-btn">
              ❌ Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="eventos-grid">
        {eventos.length === 0 ? (
          <div className="empty-state">
            <p>🙏 Programe o primeiro evento da igreja!</p>
          </div>
        ) : (
          eventos.map(evento => (
            <div key={evento.id} className="evento-card">
              <div className="evento-info">
                <h3>{evento.nome}</h3>
                <p><strong>{evento.data} • {evento.hora || 'Horário a definir'}</strong></p>
                {evento.local && <p>📍 {evento.local}</p>}
              </div>
              <div className="membro-actions">
                <button onClick={() => editarEvento(evento)} className="edit-btn" title="Editar">✏️</button>
                <button onClick={() => removerEvento(evento.id)} className="delete-btn" title="Cancelar">🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
