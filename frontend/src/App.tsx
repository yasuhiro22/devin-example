import { useState, useEffect } from 'react'
import { Loader2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface Todo {
  id: number
  text: string
  createdAt: string
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isAddingTodo, setIsAddingTodo] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

  const fetchTodos = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${API_URL}/todos`)
      if (response.ok) {
        const data = await response.json()
        setTodos(data)
      }
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const addTodo = async () => {
    if (!newTodo.trim()) return

    setIsAddingTodo(true)
    try {
      const response = await fetch(`${API_URL}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: newTodo.trim() }),
      })

      if (response.ok) {
        const newTodoItem = await response.json()
        setTodos(prev => [...prev, newTodoItem])
        setNewTodo('')
      }
    } catch (error) {
      console.error('Failed to add todo:', error)
    } finally {
      setIsAddingTodo(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Todo リスト
        </h1>

        <div className="flex gap-2 mb-6">
          <Input
            type="text"
            placeholder="新しいタスクを入力..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isAddingTodo && addTodo()}
            className="flex-1"
          />
          <Button
            onClick={addTodo}
            disabled={isAddingTodo || !newTodo.trim()}
            className="px-4"
          >
            {isAddingTodo ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </Button>
        </div>

        <div className="space-y-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
              <span className="ml-2 text-gray-500">読み込み中...</span>
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              タスクがありません
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="p-3 bg-gray-50 rounded-md border border-gray-200"
              >
                <p className="text-gray-800">{todo.text}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(todo.createdAt).toLocaleString('ja-JP')}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
