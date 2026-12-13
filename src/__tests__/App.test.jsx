import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import App from '../App'
import api from '../api'

jest.mock('../api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  }
}))

beforeEach(() => {
  jest.clearAllMocks()
  api.get.mockResolvedValue({ data: [] })
})

describe('Pruebas de EventUni', () => {

  test('La aplicación se muestra correctamente', async () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Inicio' })
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith('/eventos')
      expect(api.get).toHaveBeenCalledWith('/participantes')
      expect(api.get).toHaveBeenCalledWith('/inscripciones')
    })
  })

  test('Carga los datos desde el backend', async () => {
    render(<App />)

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledTimes(3)
    })
  })

})