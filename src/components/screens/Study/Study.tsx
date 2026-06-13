import { useCallback, useEffect, useState } from "react";
import { IconX, IconRotateClockwise } from "@tabler/icons-react";
import type { Screen } from "../../../data/mock";
import { studyCards } from "../../../data/mock";
import { Button } from "../../ui/Button";
import { ProgressBar } from "../../ui/ProgressBar";
import { Tag } from "../../ui/Tag";
import classes from "./Study.module.css";

const ratings = [
	{ key: "again", label: "Again", hint: "<1m", variant: "again" as const },
	{ key: "hard", label: "Hard", hint: "8m", variant: "hard" as const },
	{ key: "good", label: "Good", hint: "1d", variant: "good" as const },
	{ key: "easy", label: "Easy", hint: "4d", variant: "easy" as const },
];

interface StudyProps {
	onNavigate: (screen: Screen) => void;
}

export function Study({ onNavigate }: StudyProps) {
	const [index, setIndex] = useState(0);
	const [flipped, setFlipped] = useState(false);
	const [done, setDone] = useState(false);

	const total = studyCards.length;
	const card = studyCards[index];

	const flip = useCallback(() => setFlipped(f => !f), []);

	const rate = useCallback(() => {
		if (index + 1 >= total) {
			setDone(true);
		} else {
			setIndex(i => i + 1);
			setFlipped(false);
		}
	}, [index, total]);

	const restart = () => {
		setIndex(0);
		setFlipped(false);
		setDone(false);
	};

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (done) return;
			if (e.code === "Space") {
				e.preventDefault();
				flip();
			} else if (flipped && ["1", "2", "3", "4"].includes(e.key)) {
				rate();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [flip, rate, flipped, done]);

	if (done) {
		return (
			<div className={classes.page}>
				<div className={classes.complete}>
					<span className={classes.confetti}>🎉</span>
					<h2>Session complete!</h2>
					<p>You reviewed {total} cards. Nice work.</p>
					<div className={classes.completeActions}>
						<Button variant="primary" onClick={restart}>
							Study again
						</Button>
						<Button
							variant="subtle"
							onClick={() => onNavigate("dashboard")}
						>
							Back to dashboard
						</Button>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className={classes.page}>
			<div className={classes.bar}>
				<button
					className={classes.close}
					onClick={() => onNavigate("dashboard")}
					aria-label="End session"
				>
					<IconX size={20} />
				</button>
				<div className={classes.progress}>
					<ProgressBar
						value={((index + (flipped ? 0.5 : 0)) / total) * 100}
						color="var(--good)"
					/>
				</div>
				<span className={classes.counter}>
					{index + 1} / {total}
				</span>
			</div>

			<span className={classes.deckTag}>{card.deck}</span>

			<button className={classes.card} onClick={flip}>
				<span className={classes.side}>
					{flipped ? "ANSWER" : "QUESTION"}
				</span>
				<p className={classes.cardText}>
					{flipped ? card.back : card.front}
				</p>
				<div className={classes.tags}>
					{card.tags.map(t => (
						<Tag key={t}>{t}</Tag>
					))}
				</div>
				{!flipped && (
					<span className={classes.flipHint}>
						<IconRotateClockwise size={14} /> Tap or press Space to
						flip
					</span>
				)}
			</button>

			<div className={classes.footer}>
				{!flipped ? (
					<Button variant="primary" size="lg" fullWidth onClick={flip}>
						Show answer
					</Button>
				) : (
					<div className={classes.ratings}>
						{ratings.map(r => (
							<Button
								key={r.key}
								variant={r.variant}
								size="lg"
								onClick={rate}
							>
								<span className={classes.ratingLabel}>
									{r.label}
								</span>
								<span className={classes.ratingHint}>
									{r.hint}
								</span>
							</Button>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
