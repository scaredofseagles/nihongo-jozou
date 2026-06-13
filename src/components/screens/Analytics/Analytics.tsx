import {
	analyticsStats,
	activitySeries,
	activityLabels,
	retention,
} from "../../../data/mock";
import { Card } from "../../ui/Card";
import { StatCard } from "../../ui/StatCard";
import { LineChart } from "./LineChart";
import { Donut } from "./Donut";
import classes from "./Analytics.module.css";

export function Analytics() {
	return (
		<div className={classes.page}>
			<div className={classes.head}>
				<h1 className={classes.title}>Analytics</h1>
				<p className={classes.sub}>Your learning, by the numbers.</p>
			</div>

			<div className={classes.stats}>
				{analyticsStats.map(s => (
					<StatCard key={s.label} {...s} />
				))}
			</div>

			<div className={classes.charts}>
				<Card className={classes.activity}>
					<h3 className={classes.cardTitle}>Review Activity</h3>
					<p className={classes.cardSub}>Reviews per day · last 14 days</p>
					<LineChart data={activitySeries} labels={activityLabels} />
				</Card>

				<Card className={classes.retention}>
					<h3 className={classes.cardTitle}>Answer Breakdown</h3>
					<div className={classes.donutWrap}>
						<Donut segments={retention} />
						<div className={classes.legend}>
							{retention.map(seg => (
								<div key={seg.label} className={classes.legendRow}>
									<span
										className={classes.swatch}
										style={{ background: seg.color }}
									/>
									<span className={classes.legendLabel}>
										{seg.label}
									</span>
									<span className={classes.legendValue}>
										{seg.value}%
									</span>
								</div>
							))}
						</div>
					</div>
				</Card>
			</div>
		</div>
	);
}
