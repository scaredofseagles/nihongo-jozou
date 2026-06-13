import classes from "./Slider.module.css";

interface SliderProps {
	value: number;
	min?: number;
	max?: number;
	step?: number;
	onChange: (value: number) => void;
}

export function Slider({
	value,
	min = 0,
	max = 100,
	step = 1,
	onChange,
}: SliderProps) {
	const pct = ((value - min) / (max - min)) * 100;
	return (
		<input
			type="range"
			className={classes.slider}
			min={min}
			max={max}
			step={step}
			value={value}
			onChange={e => onChange(Number(e.target.value))}
			style={{
				background: `linear-gradient(to right, var(--accent) ${pct}%, var(--bg-elevated) ${pct}%)`,
			}}
		/>
	);
}
