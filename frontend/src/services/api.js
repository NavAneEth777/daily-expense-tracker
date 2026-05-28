import axios from 'axios'
const API = axios.create({ baseURL: '/api/expenses' })
export const getAllExpenses     = ()           => API.get('/')
export const addExpense        = (data)       => API.post('/', data)
export const updateExpense     = (id, data)   => API.put(`/${id}`, data)
export const deleteExpense     = (id)         => API.delete(`/${id}`)
export const getByCategory     = (cat)        => API.get(`/category/${cat}`)
export const getMonthlySummary = (month, year)=> API.get(`/summary?month=${month}&year=${year}`)
