import { useScreenStore } from "../../store/useScreenStore";
import { navItems } from "./nav-items";
import classes from "./BottomNav.module.css";

export function BottomNav() {
	const active = useScreenStore(s => s.active);
	const navigate = useScreenStore(s => s.navigate);

	return (
		<nav className={classes.nav}>
			{navItems.map(item => (
				<button
					key={item.screen}
					className={classes.item}
					data-active={item.screen === active || undefined}
					onClick={() => navigate(item.screen)}
					aria-label={item.label}
				>
					<item.icon size={22} stroke={1.6} />
					<span className={classes.label}>{item.label}</span>
				</button>
			))}
		</nav>
	);
}
