import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MetricCard } from '../components/molecules/MetricCard.jsx'

describe('MetricCard', ()=>{
  it('renders title and value', ()=>{
    render(<MetricCard title="Total Server" value="5" delta="2" variant="server" trend={[10,20,30]} />)
    expect(screen.getByText('Total Server')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })
})
