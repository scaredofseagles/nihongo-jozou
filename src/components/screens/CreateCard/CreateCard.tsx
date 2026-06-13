import { useState } from "react";
import { IconPlus } from "@tabler/icons-react";
import { deckNames } from "../../../data/mock";
import { Card } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { Tag } from "../../ui/Tag";
import classes from "./CreateCard.module.css";

export function CreateCard() {
	const [front, setFront] = useState("");
	const [back, setBack] = useState("");
	const [deck, setDeck] = useState(deckNames[0]);
	const [tags, setTags] = useState<string[]>(["new"]);
	const [tagInput, setTagInput] = useState("");
	const [saved, setSaved] = useState(false);

	const addTag = () => {
		const t = tagInput.trim();
		if (t && !tags.includes(t)) setTags([...tags, t]);
		setTagInput("");
	};

	const removeTag = (t: string) => setTags(tags.filter(x => x !== t));

	const reset = (keepDeck = false) => {
		setFront("");
		setBack("");
		if (!keepDeck) setTags(["new"]);
		setSaved(true);
		setTimeout(() => setSaved(false), 1800);
	};

	return (
		<div className={classes.page}>
			<div className={classes.head}>
				<h1 className={classes.title}>Create a card</h1>
				<p className={classes.sub}>Add a new card to one of your decks.</p>
			</div>

			<Card padding="lg" className={classes.form}>
				<div className={classes.field}>
					<label className={classes.label}>Deck</label>
					<select
						className={classes.select}
						value={deck}
						onChange={e => setDeck(e.target.value)}
					>
						{deckNames.map(d => (
							<option key={d} value={d}>
								{d}
							</option>
						))}
					</select>
				</div>

				<div className={classes.field}>
					<label className={classes.label}>Front</label>
					<textarea
						className={classes.textarea}
						placeholder="The question or prompt…"
						value={front}
						onChange={e => setFront(e.target.value)}
						rows={3}
					/>
				</div>

				<div className={classes.field}>
					<label className={classes.label}>Back</label>
					<textarea
						className={classes.textarea}
						placeholder="The answer…"
						value={back}
						onChange={e => setBack(e.target.value)}
						rows={4}
					/>
				</div>

				<div className={classes.field}>
					<label className={classes.label}>Tags</label>
					<div className={classes.tagInputRow}>
						<input
							className={classes.input}
							placeholder="Add a tag and press Enter"
							value={tagInput}
							onChange={e => setTagInput(e.target.value)}
							onKeyDown={e => {
								if (e.key === "Enter") {
									e.preventDefault();
									addTag();
								}
							}}
						/>
						<Button
							variant="subtle"
							size="sm"
							leftIcon={<IconPlus size={14} />}
							onClick={addTag}
						>
							Add
						</Button>
					</div>
					{tags.length > 0 && (
						<div className={classes.tags}>
							{tags.map(t => (
								<Tag key={t} onRemove={() => removeTag(t)}>
									{t}
								</Tag>
							))}
						</div>
					)}
				</div>

				<div className={classes.actions}>
					<Button
						variant="outline"
						onClick={() => reset(true)}
						disabled={!front || !back}
					>
						Save &amp; add another
					</Button>
					<Button
						variant="primary"
						onClick={() => reset()}
						disabled={!front || !back}
					>
						Save card
					</Button>
				</div>

				{saved && (
					<div className={classes.toast}>✓ Card saved to {deck}</div>
				)}
			</Card>
		</div>
	);
}
