import type { Point } from '../types/geometry'
import type { Station } from '../model/station'
import { createSmartOctolinearPath, snapPointToOctolinear } from '../geometry/octolinear'

/**
 * World-unit radius within which the pointer is treated as hovering a
 * target station, so the preview shows the exact route addSegment will
 * create. Like the station hit circles themselves, it scales with the
 * viewport zoom.
 */
export const PREVIEW_STATION_HOVER_RADIUS = 20

type ComputeSegmentPreviewPointsArgs = {
    from: Point
    pointer: Point
    stations: Station[]
    excludeStationId: string
    freeformMode: boolean
    hoverRadius: number
}

/**
 * Compute the polyline shown as the segment-drawing preview.
 *
 * When the pointer hovers another station (within `hoverRadius` world units),
 * the preview mirrors what addSegment will commit: the smart octolinear route
 * between the two station centres (avoiding other stations as obstacles), or
 * a straight line in freeform mode. Otherwise it falls back to a straight
 * hint from the pending station toward the pointer, snapped to the nearest
 * 45° ray outside freeform mode.
 */
export function computeSegmentPreviewPoints({
    from,
    pointer,
    stations,
    excludeStationId,
    freeformMode,
    hoverRadius,
}: ComputeSegmentPreviewPointsArgs): Point[] {
    let target: Station | null = null
    let minDist = hoverRadius
    for (const station of stations) {
        if (station.id === excludeStationId) continue
        const d = Math.hypot(station.x - pointer.x, station.y - pointer.y)
        if (d < minDist) {
            minDist = d
            target = station
        }
    }

    if (target) {
        const fromPoint = { x: from.x, y: from.y }
        const toPoint = { x: target.x, y: target.y }
        if (freeformMode) {
            return [fromPoint, toPoint]
        }
        const obstacles = stations
            .filter((s) => s.id !== excludeStationId && s.id !== target.id)
            .map((s) => ({ x: s.x, y: s.y }))
        return createSmartOctolinearPath(fromPoint, toPoint, obstacles)
    }

    if (freeformMode) {
        return [
            { x: from.x, y: from.y },
            { x: pointer.x, y: pointer.y },
        ]
    }

    const snapped = snapPointToOctolinear(from, pointer)
    return [
        { x: from.x, y: from.y },
        { x: snapped.x, y: snapped.y },
    ]
}
