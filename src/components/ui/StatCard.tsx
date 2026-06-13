import type { ReactNode } from "react";
import { Card } from "./Card";
import classes from "./StatCard.module.css";

interface StatCardProps {
	label: string;
	value: string;
	delta?: string;
	trend?: "up" | "down";
	icon?: ReactNode;
}

export function StatCard({ label, value, delta, trend, icon }: StatCardProps) {
	return (
		<Card padding="md" className={classes.stat}>
			<div className={classes.top}>
				<span className={classes.label}>{label}</span>
				{icon && <span className={classes.icon}>{icon}</span>}
			</div>
			<div className={classes.value}>{value}</div>
			{delta && (
				<span
					className={`${classes.delta} ${
						trend === "down" ? classes.down : classes.up
					}`}
				>
					{trend === "down" ? "▼" : "▲"} {delta}
				</span>
			)}
		</Card>
	);
}
