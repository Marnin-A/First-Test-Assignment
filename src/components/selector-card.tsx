import React from "react";
import DoneButton from "./done-button";
import SelectorButton from "./selector-button";

export default function SelectorCard() {
	const [selectedHistory, setSelectedHistory] = React.useState<Set<string>>(
		new Set()
	);
	const [selectedPages, setSelectedPages] = React.useState<Set<string>>(
		new Set()
	);
	const handleSelectorClick = (id: string) => {
		if (!selectedHistory.has(id)) {
			setSelectedHistory((prev) => new Set(prev).add(id));
			if (id === "all") {
				setSelectedPages(new Set(["all", "1", "2", "3", "4", "5"]));
				return;
			}
		}
		setSelectedPages((prev) => {
			const newSet = new Set(prev);
			if (newSet.has(id)) {
				newSet.delete(id);
			} else {
				newSet.add(id);
			}
			return newSet;
		});
	};

	return (
		<div className="min-w-[370px] min-h-80 rounded-md shadow-[0_0_10px_rgba(0,0,0,0.15)] flex flex-col pt-2.5 pb-2.5 bg-white">
			<SelectorButton
				key={"all"}
				id={"all"}
				onChange={handleSelectorClick}
				isSelected={selectedPages.has("all")}
			/>
			<div className="w-full px-[15px]">
				<div className="my-2.5 w-full bg-borders-gray-main h-px" />
			</div>
			<div className="flex flex-col">
				{Array.from({ length: 5 }, (_, i) => (
					<SelectorButton
						key={i}
						id={(i + 1).toString()}
						onChange={handleSelectorClick}
						isSelected={selectedPages.has((i + 1).toString())}
						inHistory={selectedHistory.has((i + 1).toString())}
					/>
				))}
			</div>
			<div className="w-full px-[15px]">
				<div className="mt-1 mb-2.5 w-full bg-borders-gray-main h-px" />
			</div>
			<DoneButton onClick={() => {}} />
		</div>
	);
}
