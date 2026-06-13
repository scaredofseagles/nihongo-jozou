import { IconPlus, IconDotsVertical, IconPlayerPlay } from "@tabler/icons-react";
import type { Screen } from "../../../data/mock";
import { decks } from "../../../data/mock";
import { Card } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { ProgressBar } from "../../ui/ProgressBar";
import classes from "./Decks.module.css";

interface DecksProps {
	onNavigate: (screen: Screen) => void;
}

export function Decks({ onNavigate }: DecksProps) {
	return (
		<div className={classes.page}>
			<div className={classes.head}>
				<div>
					<h1 className={classes.title}>Decks</h1>
					<p className={classes.sub}>
						{decks.length} decks ·{" "}
						{decks.reduce((s, d) => s + d.due, 0)} cards due
					</p>
				</div>
				<Button
					variant="primary"
					leftIcon={<IconPlus size={16} />}
					onClick={() => onNavigate("create")}
				>
					New deck
				</Button>
			</div>

			<div className={classes.grid}>
				{decks.map(deck => (
					<Card key={deck.id} className={classes.deck}>
						<div className={classes.deckTop}>
							<span
								className={classes.emoji}
								style={{
									background: `color-mix(in srgb, ${deck.color} 20%, transparent)`,
								}}
							>
								{deck.emoji}
							</span>
							<button
								className={classes.menu}
								aria-label="Deck options"
							>
								<IconDotsVertical size={18} />
							</button>
						</div>

						<h3 className={classes.deckName}>{deck.name}</h3>
						<span className={classes.deckCount}>
							{deck.total} cards
						</span>

						<div className={classes.progressRow}>
							<ProgressBar
								value={deck.progress}
								color={deck.color}
							/>
							<span className={classes.pct}>{deck.progress}%</span>
						</div>

						<div className={classes.counts}>
							<span className={classes.due}>
								<b>{deck.due}</b> due
							</span>
							<span className={classes.new}>
								<b>{deck.new}</b> new
							</span>
							<span className={classes.learn}>
								<b>{deck.learning}</b> learning
							</span>
						</div>

						<Button
							variant="subtle"
							fullWidth
							leftIcon={<IconPlayerPlay size={16} />}
							onClick={() => onNavigate("study")}
						>
							Study
						</Button>
					</Card>
				))}
			</div>
		</div>
	);
}
