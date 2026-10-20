
import { beforeEach, test, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import App from './App'

beforeEach(() => {
  cleanup()

  // Simulate responses from our backend API.
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation((_url, options) => {
      // Adding a new task.
      if (options?.method === 'POST') {
        return Promise.resolve({
          ok: true,
          json: async () => ({
            id: 1,
            title: 'Learn React testing',
            completed: false,
          }),
        })
      }

      // Loading the task list.
      return Promise.resolve({
        ok: true,
        json: async () => [],
      })
    })
  )
})

test('displays the dashboard heading', () => {
  render(<App />)

  const heading = screen.getByRole('heading', {
    name: 'Task Management Dashboard',
  })

  expect(heading).toBeDefined()
})

test('adds a task when the Add Task button is clicked', async () => {
  render(<App />)

  // Enter a new task title.
  const input = screen.getByPlaceholderText('Enter a new task')

  fireEvent.change(input, {
    target: { value: 'Learn React testing' },
  })

  // Click the Add Task button.
  fireEvent.click(screen.getByRole('button', { name: 'Add Task' }))

  // Wait for React to display the newly added task.
  await waitFor(() => {
    expect(screen.getByText('Learn React testing')).toBeDefined()
  })
})
