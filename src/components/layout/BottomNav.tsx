import type { Screen } from "../../data/mock";
import { navItems } from "./nav-items";
import classes from "./BottomNav.module.css";

interface BottomNavProps {
	active: Screen;
	onNavigate: (screen: Screen) => void;
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
	return (
		<nav className={classes.nav}>
			{navItems.map(item => (
				<button
					key={item.screen}
					className={classes.item}
					data-active={item.screen === active || undefined}
					onClick={() => onNavigate(item.screen)}
					aria-label={item.label}
				>
					<item.icon size={22} stroke={1.6} />
					<span className={classes.label}>{item.label}</span>
				</button>
			))}
		</nav>
	);
}
