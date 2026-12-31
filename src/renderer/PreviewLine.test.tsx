import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { PreviewLine } from './PreviewLine'

describe('PreviewLine', () => {
    const mockLineColor = '#ff0000'

    it('renders a straight path through two points', () => {
        const { container } = render(
            <PreviewLine
                points={[{ x: 0, y: 0 }, { x: 100, y: 100 }]}
                lineColor={mockLineColor}
            />
        )

        const path = container.querySelector('path')
        expect(path).toHaveAttribute('d', 'M 0 0 L 100 100')
    })

    it('renders a routed multi-point path with a rounded bend', () => {
        const { container } = render(
            <PreviewLine
                points={[{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 50 }]}
                lineColor={mockLineColor}
            />
        )

        const path = container.querySelector('path')
        const d = path?.getAttribute('d') ?? ''
        expect(d.startsWith('M 0 0')).toBe(true)
        expect(d).toContain('Q 100 0')
        expect(d.endsWith('L 100 50')).toBe(true)
    })

    it('renders with the line color and dashed preview styling', () => {
        const { container } = render(
            <PreviewLine
                points={[{ x: 50, y: 75 }, { x: 200, y: 300 }]}
                lineColor="#00ff00"
            />
        )

        const path = container.querySelector('path')
        expect(path).toHaveAttribute('stroke', '#00ff00')
        expect(path).toHaveAttribute('stroke-width', '6')
        expect(path).toHaveAttribute('stroke-linecap', 'round')
        expect(path).toHaveAttribute('stroke-dasharray', '12 12')
        expect(path).toHaveAttribute('opacity', '0.45')
        expect(path).toHaveAttribute('fill', 'none')
    })
})
