import {
	IconLayoutDashboard,
	IconCards,
	IconPlus,
	IconStack2,
	IconChartHistogram,
	IconSettings,
	type Icon,
} from "@tabler/icons-react";
import type { Screen } from "../../data/mock";

export interface NavItem {
	screen: Screen;
	label: string;
	icon: Icon;
}

export const navItems: NavItem[] = [
	{ screen: "dashboard", label: "Dashboard", icon: IconLayoutDashboard },
	{ screen: "study", label: "Study", icon: IconCards },
	{ screen: "create", label: "Create", icon: IconPlus },
	{ screen: "decks", label: "Decks", icon: IconStack2 },
	{ screen: "analytics", label: "Analytics", icon: IconChartHistogram },
	{ screen: "settings", label: "Settings", icon: IconSettings },
];
