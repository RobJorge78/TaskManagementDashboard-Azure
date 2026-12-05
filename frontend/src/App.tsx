
import { useEffect, useState } from 'react'
import './App.css'

// Use the cloud API when configured, otherwise use localhost.
const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5285/api/tasks'

// Describe what a task looks like.
type Task = {
  id: number
  title: string
  completed: boolean
}

// Define the available filters.
type Filter = 'all' | 'active' | 'completed'

function App() {
  // Store our tasks.
  const [tasks, setTasks] = useState<Task[]>([])

  // Store the text entered by the user.
  const [newTask, setNewTask] = useState('')

  // Store the selected filter.
  const [filter, setFilter] = useState<Filter>('all')

  // Load tasks from our ASP.NET Core API.
  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to load tasks')
        }

        const savedTasks: Task[] = await response.json()
        setTasks(savedTasks)
      } catch (error) {
        console.error('Error loading tasks:', error)
      }
    }

    loadTasks()
  }, [])

  // Add a new task and save it to the database.
  async function addTask() {
    const title = newTask.trim()

    if (title === '') {
      return
    }

    try {
      const response = await fetch(
        API_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: title,
            completed: false,
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to add task')
      }

      const savedTask: Task = await response.json()

      setTasks((previousTasks) => [
        ...previousTasks,
        savedTask,
      ])

      setNewTask('')
    } catch (error) {
      console.error('Error adding task:', error)
      alert('Could not save the task.')
    }
  }

  // Mark a task as completed or active.
  async function toggleTask(id: number) {
    const task = tasks.find((item) => item.id === id)

    if (!task) {
      return
    }

    const updatedTask: Task = {
      ...task,
      completed: !task.completed,
    }

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedTask),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to update task')
      }

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item.id === id ? updatedTask : item
        )
      )
    } catch (error) {
      console.error('Error updating task:', error)
      alert('Could not update the task.')
    }
  }

  // Delete a task permanently from the database.
  async function deleteTask(id: number) {
    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: 'DELETE',
        }
      )

      if (!response.ok) {
        throw new Error('Failed to delete task')
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      )
    } catch (error) {
      console.error('Error deleting task:', error)
      alert('Could not delete the task.')
    }
  }

  // Edit a task title and save the change.
  async function editTask(id: number) {
    // Find the selected task.
    const task = tasks.find((item) => item.id === id)

    if (!task) {
      return
    }

    // Ask the user for a new title.
    const updatedTitle = window.prompt(
      'Edit task:',
      task.title
    )

    // Stop if the user cancels or enters an empty title.
    if (
      updatedTitle === null ||
      updatedTitle.trim() === ''
    ) {
      return
    }

    // Create an updated version of the task.
    const updatedTask: Task = {
      ...task,
      title: updatedTitle.trim(),
    }

    try {
      // Send the updated task to ASP.NET Core.
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedTask),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to edit task')
      }

      // Update React after the database saves the change.
      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item.id === id ? updatedTask : item
        )
      )
    } catch (error) {
      console.error('Error editing task:', error)
      alert('Could not save the edited task.')
    }
  }

  // Filter tasks based on the selected option.
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') {
      return !task.completed
    }

    if (filter === 'completed') {
      return task.completed
    }

    return true
  })

  // Count completed tasks.
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length

  return (
    <div className="app">
      <div className="dashboard">
        <h1>Task Management Dashboard</h1>

        <p>
          {completedCount} of {tasks.length} tasks completed
        </p>

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter a new task"
            value={newTask}
            onChange={(event) =>
              setNewTask(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                addTask()
              }
            }}
          />

          <button onClick={addTask}>
            Add Task
          </button>
        </div>

        <div className="filters">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>

          <button
            className={filter === 'active' ? 'active' : ''}
            onClick={() => setFilter('active')}
          >
            Active
          </button>

          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <p>No tasks to display.</p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-item" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />

                <span
                  style={{
                    textDecoration: task.completed
                      ? 'line-through'
                      : 'none',
                  }}
                >
                  {task.title}
                </span>

                <button onClick={() => editTask(task.id)}>
                  Edit
                </button>

                <button onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
