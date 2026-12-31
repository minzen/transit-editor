import { describe, expect, it } from 'vitest'
import type { Station } from '../model/station'
import { computeSegmentPreviewPoints } from './segmentPreview'

function station(id: string, x: number, y: number): Station {
    return { id, x, y }
}

describe('computeSegmentPreviewPoints', () => {
    const from = station('from', 0, 0)

    it('routes an L-shaped preview matching addSegment when hovering a non-octolinear target', () => {
        const target = station('target', 100, 50)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 105, y: 52 },
            stations: [from, target],
            excludeStationId: from.id,
            freeformMode: false,
            hoverRadius: 20,
        })

        expect(points).toEqual([
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 50 },
        ])
    })

    it('prefers the vertical-first orientation when an obstacle blocks the horizontal-first route', () => {
        const target = station('target', 100, 50)
        const obstacle = station('obstacle', 50, 0)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 105, y: 52 },
            stations: [from, target, obstacle],
            excludeStationId: from.id,
            freeformMode: false,
            hoverRadius: 20,
        })

        expect(points).toEqual([
            { x: 0, y: 0 },
            { x: 0, y: 50 },
            { x: 100, y: 50 },
        ])
    })

    it('shows a straight preview when the hovered target is already octolinear-aligned', () => {
        const target = station('target', 100, 100)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 98, y: 103 },
            stations: [from, target],
            excludeStationId: from.id,
            freeformMode: false,
            hoverRadius: 20,
        })

        expect(points).toEqual([
            { x: 0, y: 0 },
            { x: 100, y: 100 },
        ])
    })

    it('shows a straight line to the hovered target in freeform mode', () => {
        const target = station('target', 100, 50)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 105, y: 52 },
            stations: [from, target],
            excludeStationId: from.id,
            freeformMode: true,
            hoverRadius: 20,
        })

        expect(points).toEqual([
            { x: 0, y: 0 },
            { x: 100, y: 50 },
        ])
    })

    it('falls back to a 45°-snapped straight hint when no station is hovered', () => {
        const far = station('far', 500, 500)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 100, y: 40 },
            stations: [from, far],
            excludeStationId: from.id,
            freeformMode: false,
            hoverRadius: 20,
        })

        expect(points).toHaveLength(2)
        expect(points[0]).toEqual({ x: 0, y: 0 })
        expect(points[1].y).toBe(0)
        expect(points[1].x).toBeCloseTo(Math.hypot(100, 40))
    })

    it('falls back to the raw pointer in freeform mode when no station is hovered', () => {
        const far = station('far', 500, 500)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 100, y: 40 },
            stations: [from, far],
            excludeStationId: from.id,
            freeformMode: true,
            hoverRadius: 20,
        })

        expect(points).toEqual([
            { x: 0, y: 0 },
            { x: 100, y: 40 },
        ])
    })

    it('never targets the pending station itself', () => {
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 5, y: 0 },
            stations: [from],
            excludeStationId: from.id,
            freeformMode: false,
            hoverRadius: 20,
        })

        expect(points).toHaveLength(2)
        expect(points[1].x).toBeCloseTo(5)
        expect(points[1].y).toBe(0)
    })

    it('ignores stations outside the hover radius', () => {
        const target = station('target', 100, 50)
        const points = computeSegmentPreviewPoints({
            from,
            pointer: { x: 100, y: 75 },
            stations: [from, target],
            excludeStationId: from.id,
            freeformMode: false,
            hoverRadius: 20,
        })

        // Pointer is 25 units from the target: outside the hover radius,
        // so the result is the snapped hint, not the routed L-path.
        expect(points).toHaveLength(2)
    })
})
