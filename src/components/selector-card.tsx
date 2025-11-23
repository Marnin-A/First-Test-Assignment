import React, { useCallback, useMemo } from "react";
import DoneButton from "./done-button";
import SelectionModal from "./selection-modal";
import SelectorButton from "./selector-button";

export default function SelectorCard() {
	const [selectedHistory, setSelectedHistory] = React.useState<Set<string>>(
		new Set()
	);
	const [selectedPages, setSelectedPages] = React.useState<Set<string>>(
		new Set()
	);
	const [showModal, setShowModal] = React.useState(false);

	const allIds = useMemo(() => ["1", "2", "3", "4", "5"], []);

	const areAllPagesSelected = useMemo(() => {
		return allIds.every((id) => selectedPages.has(id));
	}, [selectedPages, allIds]);

	const handleSelectorClick = useCallback(
		(id: string) => {
			if (!selectedHistory.has(id)) {
				setSelectedHistory((prev) => new Set(prev).add(id));
			}

			if (id === "all") {
				if (areAllPagesSelected) {
					setSelectedPages(new Set());
				} else {
					setSelectedPages(new Set(allIds));
				}
			} else {
				setSelectedPages((prev) => {
					const newSet = new Set(prev);
					if (newSet.has(id)) {
						newSet.delete(id);
					} else {
						newSet.add(id);
					}
					return newSet;
				});
			}
		},
		[selectedHistory, areAllPagesSelected, allIds]
	);

	const handleDoneClick = () => {
		setShowModal(true);
		setTimeout(() => {
			setShowModal(false);
		}, 3000);
	};

	return (
		<div className="min-w-[370px] min-h-80 rounded-md shadow-[0_0_10px_rgba(0,0,0,0.15)] flex flex-col pt-2.5 pb-2.5 bg-white relative">
			<SelectionModal isOpen={showModal} selectedPages={selectedPages} />
			<SelectorButton
				key={"all"}
				id={"all"}
				onChange={handleSelectorClick}
				isSelected={areAllPagesSelected}
				inHistory={selectedHistory.has("all")}
			/>
			<div className="w-full px-[15px]">
				<div className="my-2.5 w-full bg-borders-gray-main h-px" />
			</div>
			<div className="flex flex-col">
				{allIds.map((id, i) => (
					<SelectorButton
						key={i}
						id={id}
						onChange={handleSelectorClick}
						isSelected={selectedPages.has(id)}
						inHistory={selectedHistory.has(id)}
					/>
				))}
			</div>
			<div className="w-full px-[15px]">
				<div className="mt-1 mb-2.5 w-full bg-borders-gray-main h-px" />
			</div>
			<DoneButton onClick={handleDoneClick} />
		</div>
	);
}
