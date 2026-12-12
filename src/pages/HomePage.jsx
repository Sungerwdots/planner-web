import { useMemo, useState } from 'react'
import Header from '../components/Header.jsx'
import TaskForm from '../components/TaskForm.jsx'
import FilterBar from '../components/FilterBar.jsx'
import TaskList from '../components/TaskList.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { createTask, getSampleTasks } from '../interfaces/Task.js'

export default function HomePage() {
  const [tasks, setTasks] = useLocalStorage('hayat-planlayici:tasks', getSampleTasks)
  const [filter, setFilter] = useState('all')
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')

  // EKLE
  function addTask(data) {
    setTasks((prev) => [createTask(data), ...prev])
  }

  // GÜNCELLE
  function updateTask(id, changes) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))
  }

  // SİL
  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }

  // LİSTELE (filtre + arama + sıralama)
  const visibleTasks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR')
    const sorted = [...tasks].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate)
      if (a.dueDate) return -1
      if (b.dueDate) return 1
      return 0
    })
    return sorted.filter((t) => {
      if (filter === 'active' && t.completed) return false
      if (filter === 'completed' && !t.completed) return false
      if (category !== 'all' && t.category !== category) return false
      if (!q) return true
      return (t.title + ' ' + t.description).toLocaleLowerCase('tr-TR').includes(q)
    })
  }, [tasks, filter, category, search])

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-deep via-forest to-teal">
      {/* yumuşak ışık geçişleri */}
      <div className="pointer-events-none absolute -top-40 right-[-12%] h-[28rem] w-[28rem] rounded-full bg-sand/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10rem] left-[-12%] h-[28rem] w-[28rem] rounded-full bg-teal/40 blur-3xl" />
      <main className="relative mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <Header total={tasks.length} completed={completedCount} />
        <TaskForm onAdd={addTask} />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          category={category}
          onCategoryChange={setCategory}
          search={search}
          onSearchChange={setSearch}
          onClearCompleted={clearCompleted}
          hasCompleted={completedCount > 0}
        />
        <TaskList tasks={visibleTasks} onUpdate={updateTask} onDelete={deleteTask} />
        <footer className="mt-10 text-center text-xs text-sand/60">
          Web Geliştirme · JavaScript Projesi · React + Tailwind CSS
        </footer>
      </main>
    </div>
  )
}
