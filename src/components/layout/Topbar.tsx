import { IconSearch, IconPlus } from "@tabler/icons-react";
import { useScreenStore } from "../../store/useScreenStore";
import { Button } from "../ui/Button";
import classes from "./Topbar.module.css";

export function Topbar() {
	const navigate = useScreenStore(s => s.navigate);

	return (
		<header className={classes.topbar}>
			<div className={classes.search}>
				<IconSearch size={18} className={classes.searchIcon} />
				<input
					className={classes.searchInput}
					placeholder="Search decks, cards…"
				/>
			</div>

			<div className={classes.actions}>
				<Button
					variant="primary"
					size="sm"
					leftIcon={<IconPlus size={16} />}
					onClick={() => navigate("create")}
				>
					<span className={classes.btnLabel}>New card</span>
				</Button>
				<div className={classes.avatar} aria-label="Account">
					A
				</div>
			</div>
		</header>
	);
}
