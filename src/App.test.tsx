import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import {
  contactLinks,
  profile,
  projects,
  skillGroups,
} from './data/portfolio'

afterEach(() => {
  cleanup()
  document.body.style.overflow = ''
})

function useMobileViewport() {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    value: 390,
  })
}

describe('portfolio', () => {
  it('presents the confirmed profile and clearly marks information still pending', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Victor Pedro', level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByText('Estudante de Ciência da Computação').length,
    ).toBeGreaterThan(0)
    expect(
      screen.getByText(/Projectos com fontes públicas/),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Licenciatura em Ciência da Computação/),
    ).toBeInTheDocument()
  })

  it('limits published content to public evidence and leaves unverified details pending', () => {
    expect(profile.interests).toHaveLength(4)
    expect(projects).toHaveLength(1)
    expect(projects[0]).toMatchObject({
      name: 'Qualidade do Código',
      status: 'por-confirmar',
      repositoryUrl: 'https://github.com/victordirio/Qualidade_De_Codigo',
    })
    expect(skillGroups.every((group) => group.skills.length === 0)).toBe(false)
    expect(contactLinks.map((link) => link.href)).toEqual([
      'mailto:victordiriocalungapedro@gmail.com',
      'https://github.com/victordirio',
      'tel:+244936496117',
    ])
  })

  it('opens the mobile navigation and closes it after a section is selected', async () => {
    useMobileViewport()
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const mobileNavigation = screen.getByRole('navigation', {
      name: 'Navegação móvel',
    })

    expect(mobileNavigation).toBeInTheDocument()
    await user.click(
      within(mobileNavigation).getByRole('link', { name: 'Sobre' }),
    )

    expect(
      screen.queryByRole('navigation', { name: 'Navegação móvel' }),
    ).not.toBeInTheDocument()
  })

  it('closes the mobile navigation with Escape and restores page scrolling', async () => {
    useMobileViewport()
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    expect(document.body.style.overflow).toBe('hidden')
    await user.keyboard('{Escape}')

    expect(
      screen.queryByRole('navigation', { name: 'Navegação móvel' }),
    ).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('provides a skip link and a confirmed GitHub profile', () => {
    render(<App />)

    expect(
      screen.getByRole('link', { name: 'Saltar para o conteúdo' }),
    ).toHaveAttribute('href', '#conteudo')
    const contactSection = screen.getByRole('region', { name: 'Contacto' })
    expect(
      within(contactSection).getByRole('link', { name: /^GitHub$/ }),
    ).toHaveAttribute('href', 'https://github.com/victordirio')

    expect(
      screen.getByRole('link', { name: 'Ver repositório' }),
    ).toHaveAttribute(
      'href',
      'https://github.com/victordirio/Qualidade_De_Codigo',
    )
  })
})
