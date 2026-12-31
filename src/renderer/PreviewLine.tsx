import type { Point } from '../types/geometry'
import { buildRoundedPolylinePath } from '../geometry/buildRoundedPath'

type Props = {
    points: Point[]
    lineColor: string
}

export function PreviewLine({ points, lineColor }: Props) {
    return (
        <path
            d={buildRoundedPolylinePath(points)}
            stroke={lineColor}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="12 12"
            opacity={0.45}
            fill="none"
            style={{ pointerEvents: 'none' }}
        />
    )
}
