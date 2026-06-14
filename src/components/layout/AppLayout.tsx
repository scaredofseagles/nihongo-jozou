import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { BottomNav } from "./BottomNav";
import classes from "./AppLayout.module.css";

interface AppLayoutProps {
	children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
	return (
		<div className={classes.shell}>
			<aside className={classes.aside}>
				<Sidebar />
			</aside>

			<div className={classes.body}>
				<Topbar />
				<main className={classes.main}>{children}</main>
			</div>

			<BottomNav />
		</div>
	);
}
