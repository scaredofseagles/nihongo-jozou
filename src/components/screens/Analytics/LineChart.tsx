interface LineChartProps {
	data: number[];
	labels: string[];
	height?: number;
}

// Lightweight inline-SVG area/line chart — no chart dependency.
export function LineChart({ data, labels, height = 200 }: LineChartProps) {
	const width = 600;
	const pad = 16;
	const max = Math.max(...data) * 1.1;
	const min = 0;
	const stepX = (width - pad * 2) / (data.length - 1);

	const x = (i: number) => pad + i * stepX;
	const y = (v: number) =>
		height - pad - ((v - min) / (max - min)) * (height - pad * 2);

	const linePath = data
		.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`)
		.join(" ");
	const areaPath = `${linePath} L ${x(data.length - 1)} ${height - pad} L ${x(
		0,
	)} ${height - pad} Z`;

	return (
		<svg
			viewBox={`0 0 ${width} ${height}`}
			width="100%"
			height={height}
			preserveAspectRatio="none"
			role="img"
			aria-label="Review activity over time"
		>
			<defs>
				<linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
					<stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
				</linearGradient>
			</defs>

			{/* gridlines */}
			{[0.25, 0.5, 0.75].map(g => (
				<line
					key={g}
					x1={pad}
					x2={width - pad}
					y1={pad + g * (height - pad * 2)}
					y2={pad + g * (height - pad * 2)}
					stroke="var(--border)"
					strokeWidth="1"
				/>
			))}

			<path d={areaPath} fill="url(#areaFill)" />
			<path
				d={linePath}
				fill="none"
				stroke="var(--accent)"
				strokeWidth="2.5"
				strokeLinejoin="round"
				strokeLinecap="round"
			/>

			{data.map((v, i) => (
				<circle
					key={i}
					cx={x(i)}
					cy={y(v)}
					r="3"
					fill="var(--bg-surface)"
					stroke="var(--accent)"
					strokeWidth="2"
				/>
			))}

			{labels.map((l, i) => (
				<text
					key={i}
					x={x(i)}
					y={height - 2}
					fontSize="10"
					fill="var(--text-muted)"
					textAnchor="middle"
				>
					{l}
				</text>
			))}
		</svg>
	);
}
