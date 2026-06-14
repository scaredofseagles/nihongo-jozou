import { IconLogout, IconSwitchHorizontal } from "@tabler/icons-react";
import { useScreenStore } from "../../store/useScreenStore";
import { navItems } from "./nav-items";
import classes from "./Sidebar.module.css";

export function Sidebar() {
	const active = useScreenStore(s => s.active);
	const navigate = useScreenStore(s => s.navigate);

	return (
		<nav className={classes.sidebar}>
			<div className={classes.brand}>
				<span className={classes.logo}>◆</span>
				<span className={classes.brandName}>MemoFlow</span>
			</div>

			<div className={classes.links}>
				{navItems.map(item => (
					<button
						key={item.screen}
						className={classes.link}
						data-active={item.screen === active || undefined}
						onClick={() => navigate(item.screen)}
					>
						<item.icon className={classes.linkIcon} stroke={1.6} size={20} />
						<span>{item.label}</span>
					</button>
				))}
			</div>

			<div className={classes.footer}>
				<button className={classes.link}>
					<IconSwitchHorizontal
						className={classes.linkIcon}
						stroke={1.6}
						size={20}
					/>
					<span>Change account</span>
				</button>
				<button className={classes.link}>
					<IconLogout className={classes.linkIcon} stroke={1.6} size={20} />
					<span>Log out</span>
				</button>
			</div>
		</nav>
	);
}
