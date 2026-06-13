import "@mantine/core/styles.css";

import { useState } from "react";
import { MantineProvider, createTheme } from "@mantine/core";
import {
	QueryClient,
	QueryClientProvider,
} from "@tanstack/react-query";

import type { Screen } from "./data/mock";
import { AppLayout } from "./components/layout/AppLayout";
import { Dashboard } from "./components/screens/Dashboard/Dashboard";
import { Study } from "./components/screens/Study/Study";
import { CreateCard } from "./components/screens/CreateCard/CreateCard";
import { Decks } from "./components/screens/Decks/Decks";
import { Analytics } from "./components/screens/Analytics/Analytics";
import { Settings } from "./components/screens/Settings/Settings";

const theme = createTheme({
	primaryColor: "violet",
	fontFamily:
		'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
});

const queryClient = new QueryClient();

function App() {
	const [active, setActive] = useState<Screen>("dashboard");

	const renderScreen = () => {
		switch (active) {
			case "dashboard":
				return <Dashboard onNavigate={setActive} />;
			case "study":
				return <Study onNavigate={setActive} />;
			case "create":
				return <CreateCard />;
			case "decks":
				return <Decks onNavigate={setActive} />;
			case "analytics":
				return <Analytics />;
			case "settings":
				return <Settings />;
		}
	};

	return (
		<MantineProvider theme={theme} defaultColorScheme="dark">
			<QueryClientProvider client={queryClient}>
				<AppLayout active={active} onNavigate={setActive}>
					{renderScreen()}
				</AppLayout>
			</QueryClientProvider>
		</MantineProvider>
	);
}

export default App;
