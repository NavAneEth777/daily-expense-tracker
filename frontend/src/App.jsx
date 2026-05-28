import { useState, useEffect } from 'react'
import { getAllExpenses, addExpense, updateExpense, deleteExpense, getMonthlySummary } from './services/api'
import './App.css'

const CATS = ['FOOD','TRAVEL','BILLS','SHOPPING','HEALTH','EDUCATION','ENTERTAINMENT','OTHER']
const EMOJI = { FOOD:'🍔', TRAVEL:'🚗', BILLS:'💡', SHOPPING:'🛍️', HEALTH:'💊', EDUCATION:'📚', ENTERTAINMENT:'🎬', OTHER:'📦' }
const EMPTY = { title:'', amount:'', category:'FOOD', note:'', date: new Date().toISOString().split('T')[0] }

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [form, setForm]         = useState(EMPTY)
  const [editId, setEditId]     = useState(null)
  const [filter, setFilter]     = useState('ALL')
  const [summary, setSummary]   = useState(null)
  const [toast, setToast]       = useState('')

  const now = new Date()

  useEffect(() => { fetchAll(); fetchSummary() }, [])

  const fetchAll = async () => {
    const res = await getAllExpenses(); setExpenses(res.data)
  }
  const fetchSummary = async () => {
    const res = await getMonthlySummary(now.getMonth() + 1, now.getFullYear()); setSummary(res.data)
  }

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editId) { await updateExpense(editId, form); showToast('✅ Expense updated!') }
      else        { await addExpense(form);             showToast('✅ Expense added!') }
      setForm(EMPTY); setEditId(null); fetchAll(); fetchSummary()
    } catch (err) {
      showToast('❌ ' + (err.response?.data?.error || 'Something went wrong'))
    }
  }

  const handleEdit = (exp) => {
    setEditId(exp.id)
    setForm({ title: exp.title, amount: exp.amount, category: exp.category, note: exp.note || '', date: exp.date })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return
    await deleteExpense(id); showToast('🗑️ Deleted.'); fetchAll(); fetchSummary()
  }

  const displayed = filter === 'ALL' ? expenses : expenses.filter(e => e.category === filter)
  const displayedTotal = displayed.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <span className="logo">💰</span>
          <div>
            <h1>Daily Expense Tracker</h1>
            <p>Track your spending day by day</p>
          </div>
        </div>
      </header>

      <div className="content">
        {toast && <div className="toast">{toast}</div>}

        {/* Summary Cards */}
        {summary && (
          <div className="summary-row">
            <div className="sum-card main">
              <span className="sum-label">This Month Total</span>
              <span className="sum-val">₹{summary.total?.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
            </div>
            {Object.entries(summary.byCategory || {}).map(([cat, amt]) => (
              <div className="sum-card" key={cat}>
                <span className="sum-label">{EMOJI[cat]} {cat}</span>
                <span className="sum-val small">₹{amt.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
              </div>
            ))}
          </div>
        )}

        <div className="grid">
          {/* Form */}
          <div className="card">
            <h2>{editId ? '✏️ Edit Expense' : '➕ Add Expense'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="field"><label>What did you spend on? *</label>
                <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Lunch at canteen" required /></div>
              <div className="field"><label>Amount (₹) *</label>
                <input type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} placeholder="120" required /></div>
              <div className="field"><label>Category *</label>
                <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                  {CATS.map(c=><option key={c} value={c}>{EMOJI[c]} {c}</option>)}
                </select>
              </div>
              <div className="field"><label>Date</label>
                <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} /></div>
              <div className="field"><label>Note (optional)</label>
                <input value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Any note..." /></div>
              <div className="btn-row">
                <button type="submit" className="btn-primary">{editId ? 'Update' : 'Add Expense'}</button>
                {editId && <button type="button" className="btn-ghost" onClick={()=>{setEditId(null);setForm(EMPTY)}}>Cancel</button>}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="card">
            <div className="list-top">
              <h2>Expenses</h2>
              <strong className="total-shown">Showing: ₹{displayedTotal.toLocaleString('en-IN', {minimumFractionDigits:2})}</strong>
            </div>

            {/* Category Filter */}
            <div className="filters">
              <button className={filter==='ALL'?'f-btn active':'f-btn'} onClick={()=>setFilter('ALL')}>All</button>
              {CATS.map(c=>(
                <button key={c} className={filter===c?'f-btn active':'f-btn'} onClick={()=>setFilter(c)}>{EMOJI[c]}</button>
              ))}
            </div>

            {displayed.length === 0 && <p className="empty">No expenses found.</p>}
            <div className="exp-list">
              {displayed.map(exp => (
                <div className="exp-row" key={exp.id}>
                  <span className="exp-icon">{EMOJI[exp.category]}</span>
                  <div className="exp-info">
                    <strong>{exp.title}</strong>
                    <small>{exp.category} • {exp.date}{exp.note ? ` • ${exp.note}` : ''}</small>
                  </div>
                  <span className="exp-amt">₹{exp.amount?.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
                  <div className="exp-actions">
                    <button className="ic-btn" onClick={()=>handleEdit(exp)} title="Edit">✏️</button>
                    <button className="ic-btn" onClick={()=>handleDelete(exp.id)} title="Delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
