import { IconLogout, IconSwitchHorizontal } from "@tabler/icons-react";
import type { Screen } from "../../data/mock";
import { navItems } from "./nav-items";
import classes from "./Sidebar.module.css";

interface SidebarProps {
	active: Screen;
	onNavigate: (screen: Screen) => void;
}

export function Sidebar({ active, onNavigate }: SidebarProps) {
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
						onClick={() => onNavigate(item.screen)}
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
