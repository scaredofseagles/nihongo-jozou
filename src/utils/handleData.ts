export const getDecks = async () => {
	const res = await fetch("http://localhost:8787/deck/all").then(r =>
		r.json(),
	);
	if (!res) throw new Error();
	const data = res?.data.map((deck: Record<string, unknown>) => {
		return {
			...deck,
			cards: deck["Card_Table"],
		};
	});
	return data;
};
