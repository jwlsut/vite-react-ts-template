import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App routing', () => {
  it('shows the login screen at /login', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByText('欢迎登录')).toBeInTheDocument()
  })

  it('renders products screen at /apply/products', () => {
    render(
      <MemoryRouter initialEntries={['/apply/products']}>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByText('选择贷款产品')).toBeInTheDocument()
  })

  it('redirects unknown paths to /login', () => {
    render(
      <MemoryRouter initialEntries={['/nope']}>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByText('欢迎登录')).toBeInTheDocument()
  })
})
