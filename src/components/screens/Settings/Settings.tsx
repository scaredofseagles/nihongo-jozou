import { useState } from "react";
import { IconCloud, IconWifi, IconMoon, IconBell } from "@tabler/icons-react";
import { Card } from "../../ui/Card";
import { Toggle } from "../../ui/Toggle";
import { Slider } from "../../ui/Slider";
import classes from "./Settings.module.css";

export function Settings() {
	const [newPerDay, setNewPerDay] = useState(20);
	const [maxReviews, setMaxReviews] = useState(200);
	const [learningSteps, setLearningSteps] = useState(3);
	const [darkMode, setDarkMode] = useState(true);
	const [notifications, setNotifications] = useState(true);
	const [offline, setOffline] = useState(true);
	const [cloudSync, setCloudSync] = useState(true);

	return (
		<div className={classes.page}>
			<div className={classes.head}>
				<h1 className={classes.title}>Study Options</h1>
				<p className={classes.sub}>Tune how your sessions behave.</p>
			</div>

			<Card padding="lg" className={classes.group}>
				<h3 className={classes.groupTitle}>Daily limits</h3>

				<div className={classes.sliderRow}>
					<div className={classes.sliderHead}>
						<span className={classes.rowLabel}>New cards / day</span>
						<span className={classes.value}>{newPerDay}</span>
					</div>
					<Slider
						value={newPerDay}
						min={0}
						max={100}
						onChange={setNewPerDay}
					/>
				</div>

				<div className={classes.sliderRow}>
					<div className={classes.sliderHead}>
						<span className={classes.rowLabel}>Max reviews / day</span>
						<span className={classes.value}>{maxReviews}</span>
					</div>
					<Slider
						value={maxReviews}
						min={0}
						max={500}
						step={10}
						onChange={setMaxReviews}
					/>
				</div>

				<div className={classes.sliderRow}>
					<div className={classes.sliderHead}>
						<span className={classes.rowLabel}>Learning steps</span>
						<span className={classes.value}>{learningSteps}</span>
					</div>
					<Slider
						value={learningSteps}
						min={1}
						max={6}
						onChange={setLearningSteps}
					/>
				</div>
			</Card>

			<Card padding="lg" className={classes.group}>
				<h3 className={classes.groupTitle}>Preferences</h3>

				<Row
					icon={<IconMoon size={18} />}
					label="Dark mode"
					desc="Use the dark theme everywhere"
					checked={darkMode}
					onChange={setDarkMode}
				/>
				<Row
					icon={<IconBell size={18} />}
					label="Study reminders"
					desc="Daily push notification"
					checked={notifications}
					onChange={setNotifications}
				/>
				<Row
					icon={<IconWifi size={18} />}
					label="Offline mode"
					desc="Cache decks for offline study"
					checked={offline}
					onChange={setOffline}
				/>
				<Row
					icon={<IconCloud size={18} />}
					label="Cloud sync"
					desc="Sync across all your devices"
					checked={cloudSync}
					onChange={setCloudSync}
				/>
			</Card>
		</div>
	);
}

interface RowProps {
	icon: React.ReactNode;
	label: string;
	desc: string;
	checked: boolean;
	onChange: (v: boolean) => void;
}

function Row({ icon, label, desc, checked, onChange }: RowProps) {
	return (
		<div className={classes.row}>
			<span className={classes.rowIcon}>{icon}</span>
			<div className={classes.rowText}>
				<span className={classes.rowLabel}>{label}</span>
				<span className={classes.rowDesc}>{desc}</span>
			</div>
			<Toggle checked={checked} onChange={onChange} label={label} />
		</div>
	);
}
