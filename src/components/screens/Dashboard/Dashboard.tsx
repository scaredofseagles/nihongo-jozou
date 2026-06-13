import {
	IconBolt,
	IconFlame,
	IconCards,
	IconTargetArrow,
	IconChevronRight,
	IconPlayerPlay,
} from "@tabler/icons-react";
import type { Screen } from "../../../data/mock";
import {
	dashboardStats,
	decks,
	todayProgress,
	upNext,
	userName,
} from "../../../data/mock";
import { Card } from "../../ui/Card";
import { StatCard } from "../../ui/StatCard";
import { RingProgress } from "../../ui/RingProgress";
import { ProgressBar } from "../../ui/ProgressBar";
import { Button } from "../../ui/Button";
import classes from "./Dashboard.module.css";

const statIcons = [
	<IconCards size={18} key="c" />,
	<IconFlame size={18} key="f" />,
	<IconBolt size={18} key="b" />,
	<IconTargetArrow size={18} key="t" />,
];

interface DashboardProps {
	onNavigate: (screen: Screen) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
	return (
		<div className={classes.page}>
			<div className={classes.header}>
				<div>
					<h1 className={classes.greeting}>
						Good morning, {userName} 👋
					</h1>
					<p className={classes.sub}>
						You have {dashboardStats[0].value} cards waiting for you
						today.
					</p>
				</div>
				<Button
					variant="primary"
					leftIcon={<IconPlayerPlay size={16} />}
					onClick={() => onNavigate("study")}
				>
					Start studying
				</Button>
			</div>

			<div className={classes.grid}>
				{/* Today's progress */}
				<Card className={classes.progressCard}>
					<h3 className={classes.cardTitle}>Today's Progress</h3>
					<div className={classes.ringWrap}>
						<RingProgress
							value={todayProgress}
							size={150}
							thickness={14}
							label={
								<>
									<span className={classes.ringValue}>
										{todayProgress}%
									</span>
									<span className={classes.ringLabel}>
										complete
									</span>
								</>
							}
						/>
						<div className={classes.ringMeta}>
							<div>
								<span className={classes.metaValue}>67</span>
								<span className={classes.metaLabel}>
									reviewed
								</span>
							</div>
							<div>
								<span className={classes.metaValue}>10</span>
								<span className={classes.metaLabel}>
									remaining
								</span>
							</div>
						</div>
					</div>
				</Card>

				{/* Quick stats */}
				<div className={classes.stats}>
					{dashboardStats.map((s, i) => (
						<StatCard key={s.label} {...s} icon={statIcons[i]} />
					))}
				</div>

				{/* Your decks */}
				<Card className={classes.decksCard}>
					<div className={classes.cardHead}>
						<h3 className={classes.cardTitle}>Your Decks</h3>
						<button
							className={classes.link}
							onClick={() => onNavigate("decks")}
						>
							View all <IconChevronRight size={14} />
						</button>
					</div>
					<div className={classes.deckList}>
						{decks.slice(0, 4).map(deck => (
							<button
								key={deck.id}
								className={classes.deckRow}
								onClick={() => onNavigate("study")}
							>
								<span
									className={classes.deckEmoji}
									style={{
										background: `color-mix(in srgb, ${deck.color} 20%, transparent)`,
									}}
								>
									{deck.emoji}
								</span>
								<div className={classes.deckInfo}>
									<span className={classes.deckName}>
										{deck.name}
									</span>
									<ProgressBar
										value={deck.progress}
										color={deck.color}
										height={6}
									/>
								</div>
								<span className={classes.deckDue}>
									{deck.due} due
								</span>
							</button>
						))}
					</div>
				</Card>

				{/* Up next */}
				<Card className={classes.upNextCard}>
					<h3 className={classes.cardTitle}>Up Next</h3>
					<div className={classes.upNextList}>
						{upNext.map(item => (
							<div key={item.id} className={classes.upNextRow}>
								<div>
									<span className={classes.upTitle}>
										{item.title}
									</span>
									<span className={classes.upDeck}>
										{item.deck}
									</span>
								</div>
								<span className={classes.upWhen}>
									{item.when}
								</span>
							</div>
						))}
					</div>
					<div className={classes.mascot}>
						<span className={classes.mascotFace}>🦉</span>
						<p>Consistency is the secret. Keep your streak alive!</p>
					</div>
				</Card>
			</div>
		</div>
	);
}
