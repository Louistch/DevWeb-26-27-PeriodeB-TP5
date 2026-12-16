import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Ardoise from './Ardoise.jsx'

describe('Ardoise', () => {
  it('affiche le stand par défaut quand la prop stand est absente', () => {
    render(<Ardoise nom="Le Gourmand" poids={300} />)
    screen.debug()
    expect(screen.getByText(/Camion en vadrouille/)).toBeInTheDocument()
  })

  it('affiche le stand fourni quand la prop stand est présente', () => {
    render(<Ardoise nom="Le Classique" stand="Food truck du marché" poids={250} />)
    screen.debug()
    expect(screen.getByText(/Food truck du marché/)).toBeInTheDocument()
    expect(screen.queryByText(/Camion en vadrouille/)).not.toBeInTheDocument()
  })
})

