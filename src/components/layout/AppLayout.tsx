import type { ReactNode } from "react";
import type { Screen } from "../../data/mock";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { BottomNav } from "./BottomNav";
import classes from "./AppLayout.module.css";

interface AppLayoutProps {
	active: Screen;
	onNavigate: (screen: Screen) => void;
	children: ReactNode;
}

export function AppLayout({ active, onNavigate, children }: AppLayoutProps) {
	return (
		<div className={classes.shell}>
			<aside className={classes.aside}>
				<Sidebar active={active} onNavigate={onNavigate} />
			</aside>

			<div className={classes.body}>
				<Topbar onNavigate={onNavigate} />
				<main className={classes.main}>{children}</main>
			</div>

			<BottomNav active={active} onNavigate={onNavigate} />
		</div>
	);
}
