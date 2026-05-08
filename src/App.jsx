import { useEffect, useState } from 'react'

const STORAGE_KEY = 'todo-app-items'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [items, setItems] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch (error) {
        console.error('localStorage parsing error', error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setItems(prev => [
      ...prev,
      { id: Date.now(), text: trimmed, completed: false }
    ])
    setInputValue('')
  }

  const toggleDone = id => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  const removeItem = id => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const handleSubmit = event => {
    event.preventDefault()
    addItem()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-sm sm:p-8">
        <header className="mb-8 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-brand-600">해커톤 ToDo 앱</p>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">할 일 목록</h1>
          <p className="mt-2 text-slate-500">추가, 완료, 삭제하고 브라우저에 자동 저장하세요.</p>
        </header>

        <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="todoInput" className="sr-only">할 일 추가</label>
          <input
            id="todoInput"
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="할 일을 입력하세요"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100 sm:text-lg"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-200 sm:w-auto sm:text-base"
          >
            추가
          </button>
        </form>

        <div className="space-y-3">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-500">
              현재 등록된 할 일이 없습니다.
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map(item => (
                <li key={item.id} className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3 sm:items-center">
                    <label className="flex items-center gap-3 text-slate-900">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleDone(item.id)}
                        className="h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                      />
                      <span className={`block text-base sm:text-lg ${item.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                        {item.text}
                      </span>
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-red-100"
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
