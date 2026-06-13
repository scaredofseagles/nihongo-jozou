import "@mantine/core/styles.css";

import { AppShell, MantineProvider } from "@mantine/core";
import { Navbar } from "./components/NavBar/NavBar";
import { DecksHome } from "./components/DecksHome/DecksHome";
import { getDecks } from "./utils/handleData";

import {
	useQuery,
	useMutation,
	useQueryClient,
	QueryClient,
	QueryClientProvider,
} from "@tanstack/react-query";
function Todos() {
	const { data, isPending, error } = useQuery({
		queryKey: ["decks"],
		queryFn: getDecks,
	});

	if (isPending) return <span>Loading...</span>;
	if (error) return <span>Oops!</span>;

	return (
		<ul>
			{data.map(t => (
				<li key={t.id}>{t.name}</li>
			))}
		</ul>
	);
}

function App() {
	const queryClient = new QueryClient();

	return (
		<MantineProvider>
			<QueryClientProvider client={queryClient}>
				<AppShell
					navbar={{
						width: 300,
						breakpoint: "sm",
						collapsed: { mobile: true },
					}}
					padding="xl"
				>
					<AppShell.Navbar>
						<Navbar />
					</AppShell.Navbar>
					<AppShell.Main>
						<h2>main content</h2>
						<Todos />
						<DecksHome />
					</AppShell.Main>
				</AppShell>
			</QueryClientProvider>
		</MantineProvider>
	);
}

export default App;
