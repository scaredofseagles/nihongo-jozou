import classes from "./Toggle.module.css";

interface ToggleProps {
	checked: boolean;
	onChange: (checked: boolean) => void;
	label?: string;
	id?: string;
}

export function Toggle({ checked, onChange, label, id }: ToggleProps) {
	return (
		<label className={classes.wrap} htmlFor={id}>
			<button
				type="button"
				id={id}
				role="switch"
				aria-checked={checked}
				aria-label={label}
				className={`${classes.track} ${checked ? classes.on : ""}`}
				onClick={() => onChange(!checked)}
			>
				<span className={classes.thumb} />
			</button>
		</label>
	);
}
