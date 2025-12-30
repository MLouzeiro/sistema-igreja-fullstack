import { useState, useEffect } from 'react'

export default function Tarefas() {
  const [tarefas, setTarefas] = useState([])
  const [novaTarefa, setNovaTarefa] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('tarefasIgreja')
    if (saved) setTarefas(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('tarefasIgreja', JSON.stringify(tarefas))
  }, [tarefas])

  // ... (mantenha todas as funções: adicionarTarefa, toggleTarefa, etc.)
  // Cole TODO o código anterior da App aqui!

  return (
    <div className="App">
      {/* TODO o JSX anterior da App */}
    </div>
  )
}
