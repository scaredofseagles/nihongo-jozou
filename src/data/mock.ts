// Mock data for the MemoFlow UI. No backend — screens import from here so the
// user can later swap these for real data sources.

export type Screen =
	| "dashboard"
	| "study"
	| "create"
	| "decks"
	| "analytics"
	| "settings";

export interface Deck {
	id: string;
	name: string;
	emoji: string;
	color: string; // a --hue-* token value
	total: number;
	due: number;
	new: number;
	learning: number;
	progress: number; // 0..100
}

export interface StudyCard {
	id: string;
	front: string;
	back: string;
	deck: string;
	tags: string[];
}

export const decks: Deck[] = [
	{
		id: "jp-core",
		name: "Japanese Core 2k",
		emoji: "🇯🇵",
		color: "var(--hue-1)",
		total: 2000,
		due: 42,
		new: 12,
		learning: 8,
		progress: 64,
	},
	{
		id: "kanji",
		name: "Kanji Radicals",
		emoji: "🈴",
		color: "var(--hue-2)",
		total: 480,
		due: 18,
		new: 6,
		learning: 4,
		progress: 81,
	},
	{
		id: "bio",
		name: "Machine Learning",
		emoji: "🤖",
		color: "var(--hue-4)",
		total: 320,
		due: 9,
		new: 20,
		learning: 2,
		progress: 38,
	},
	{
		id: "anatomy",
		name: "Human Anatomy",
		emoji: "🫀",
		color: "var(--hue-5)",
		total: 650,
		due: 27,
		new: 0,
		learning: 5,
		progress: 72,
	},
	{
		id: "spanish",
		name: "Spanish Verbs",
		emoji: "🇪🇸",
		color: "var(--hue-3)",
		total: 410,
		due: 14,
		new: 8,
		learning: 3,
		progress: 55,
	},
	{
		id: "design",
		name: "Design Principles",
		emoji: "🎨",
		color: "var(--hue-6)",
		total: 140,
		due: 5,
		new: 4,
		learning: 1,
		progress: 90,
	},
];

export const studyCards: StudyCard[] = [
	{
		id: "c1",
		front: "What is the capital of Japan?",
		back: "Tokyo (東京) — the most populous metropolitan area in the world.",
		deck: "Japanese Core 2k",
		tags: ["geography", "japan"],
	},
	{
		id: "c2",
		front: "What does the kanji 水 mean?",
		back: "Water (mizu). It is one of the five classical elements.",
		deck: "Kanji Radicals",
		tags: ["kanji", "n5"],
	},
	{
		id: "c3",
		front: "What is gradient descent?",
		back: "An optimization algorithm that iteratively moves parameters in the direction of steepest descent of a loss function.",
		deck: "Machine Learning",
		tags: ["ml", "optimization"],
	},
	{
		id: "c4",
		front: "Which chamber of the heart pumps oxygenated blood to the body?",
		back: "The left ventricle.",
		deck: "Human Anatomy",
		tags: ["anatomy", "cardio"],
	},
	{
		id: "c5",
		front: 'Conjugate "hablar" (to speak) in the yo form, present tense.',
		back: "hablo",
		deck: "Spanish Verbs",
		tags: ["spanish", "verbs"],
	},
];

export const deckNames = decks.map(d => d.name);

// Dashboard quick stats.
export interface Stat {
	label: string;
	value: string;
	delta?: string;
	trend?: "up" | "down";
}

export const dashboardStats: Stat[] = [
	{ label: "Cards due today", value: "115", delta: "+12", trend: "up" },
	{ label: "Day streak", value: "67", delta: "+1", trend: "up" },
	{ label: "Reviews today", value: "248", delta: "+92", trend: "up" },
	{ label: "Retention", value: "94%", delta: "-1%", trend: "down" },
];

export const todayProgress = 87; // percent ring on dashboard

export interface UpNextItem {
	id: string;
	title: string;
	deck: string;
	when: string;
}

export const upNext: UpNextItem[] = [
	{ id: "u1", title: "Review session", deck: "Japanese Core 2k", when: "Now" },
	{ id: "u2", title: "New cards", deck: "Machine Learning", when: "In 2h" },
	{ id: "u3", title: "Weak cards drill", deck: "Human Anatomy", when: "Today" },
];

// Analytics — daily review counts for the activity line chart.
export const activitySeries: number[] = [
	120, 180, 90, 240, 210, 160, 300, 280, 190, 260, 320, 240, 280, 248,
];
export const activityLabels: string[] = [
	"M",
	"T",
	"W",
	"T",
	"F",
	"S",
	"S",
	"M",
	"T",
	"W",
	"T",
	"F",
	"S",
	"S",
];

export interface RetentionSegment {
	label: string;
	value: number;
	color: string;
}

export const retention: RetentionSegment[] = [
	{ label: "Again", value: 8, color: "var(--again)" },
	{ label: "Hard", value: 14, color: "var(--hard)" },
	{ label: "Good", value: 52, color: "var(--good)" },
	{ label: "Easy", value: 26, color: "var(--easy)" },
];

export const analyticsStats: Stat[] = [
	{ label: "Reviews this week", value: "2,489", delta: "+18%", trend: "up" },
	{ label: "Avg. retention", value: "94%", delta: "+2%", trend: "up" },
	{ label: "Time studied", value: "14.2h", delta: "+1.1h", trend: "up" },
	{ label: "Mature cards", value: "3,104", delta: "+86", trend: "up" },
];

export const userName = "Alex";
