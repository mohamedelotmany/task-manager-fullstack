import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:3000/tasks')
      setTasks(res.data)
    } catch (err) { console.error("Error", err) }
  }

  const addTask = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    try {
      await axios.post('http://localhost:3000/tasks', { title, status: 'OPEN' })
      setTitle('')
      fetchTasks()
    } catch (err) { console.error("Error", err) }
  }

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/tasks/${id}`)
      fetchTasks()
    } catch (err) { console.error("Error", err) }
  }

  const toggleStatus = async (id, currentStatus) => {
    const nextStates = { 'OPEN': 'IN_PROGRESS', 'IN_PROGRESS': 'DONE', 'DONE': 'OPEN' }
    try {
      await axios.patch(`http://localhost:3000/tasks/${id}/status`, { status: nextStates[currentStatus] })
      fetchTasks()
    } catch (err) { console.error("Error", err) }
  }

  useEffect(() => { fetchTasks() }, [])

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div style={styles.body}>
      <div style={styles.appContainer}>
        <header style={styles.header}>
          <h1 style={styles.mainTitle}>Task<span style={{color: '#818cf8'}}>Flow</span></h1>
          <p style={styles.subtitle}>Simplify your daily workflow</p>
        </header>

        <div style={styles.searchSection}>
          <input 
            type="text" 
            placeholder="🔍 Search tasks..." 
            style={styles.searchBar}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <form onSubmit={addTask} style={styles.addForm}>
          <input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?" 
            style={styles.addInput}
          />
          <button type="submit" style={styles.addBtn}>Add</button>
        </form>

        <div style={styles.taskList}>
          {filteredTasks.length > 0 ? (
            filteredTasks.map(t => (
              <div key={t.id} style={styles.card}>
                <div style={styles.cardContent} onClick={() => toggleStatus(t.id, t.status)}>
                  <div style={styles.statusIndicator(t.status)}></div>
                  <div>
                    <h3 style={{...styles.taskTitle, textDecoration: t.status === 'DONE' ? 'line-through' : 'none', color: t.status === 'DONE' ? '#64748b' : '#f8fafc'}}>
                      {t.title}
                    </h3>
                    <span style={styles.badge(t.status)}>{t.status}</span>
                  </div>
                </div>
                <button onClick={() => deleteTask(t.id)} style={styles.deleteIcon} title="Delete Task">✕</button>
              </div>
            ))
          ) : (
            /* --- Empty State Illustration --- */
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>✨</div>
              <h2 style={{margin: '10px 0'}}>All caught up!</h2>
              <p style={{color: '#94a3b8'}}>You've completed all your tasks or no results found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  body: { minHeight: '100vh', backgroundColor: '#0f172a', color: '#f8fafc', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", display: 'flex', justifyContent: 'center', padding: '50px 20px' },
  appContainer: { width: '100%', maxWidth: '600px' },
  header: { textAlign: 'center', marginBottom: '40px' },
  mainTitle: { fontSize: '2.8rem', fontWeight: '900', margin: '0' },
  subtitle: { color: '#94a3b8', fontSize: '1.1rem' },
  searchBar: { width: '100%', padding: '15px 20px', borderRadius: '15px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff', fontSize: '16px', marginBottom: '20px', outline: 'none', boxSizing: 'border-box' },
  addForm: { display: 'flex', gap: '10px', marginBottom: '40px' },
  addInput: { flex: 1, padding: '15px', borderRadius: '12px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff', outline: 'none' },
  addBtn: { padding: '0 30px', backgroundColor: '#6366f1', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' },
  taskList: { display: 'flex', flexDirection: 'column', gap: '15px' },
  card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b', padding: '20px', borderRadius: '18px', border: '1px solid #334155', transition: 'all 0.3s ease' },
  cardContent: { display: 'flex', alignItems: 'center', gap: '20px', flex: 1, cursor: 'pointer' },
  statusIndicator: (status) => ({ width: '6px', height: '45px', borderRadius: '10px', backgroundColor: status === 'DONE' ? '#22c55e' : status === 'IN_PROGRESS' ? '#f59e0b' : '#6366f1' }),
  taskTitle: { margin: '0 0 5px 0', fontSize: '19px', transition: 'all 0.3s' },
  badge: (status) => ({ fontSize: '10px', fontWeight: '800', padding: '3px 10px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)', color: status === 'DONE' ? '#4ade80' : '#818cf8', border: `1px solid ${status === 'DONE' ? '#22c55e44' : '#6366f144'}` }),
  deleteIcon: { background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer', padding: '10px' },
  emptyState: { textAlign: 'center', padding: '60px 20px', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', border: '2px dashed #334155' },
  emptyIcon: { fontSize: '50px', marginBottom: '10px' }
}

export default App