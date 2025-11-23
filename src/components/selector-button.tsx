import { Check } from "lucide-react";
import React from "react";

type PageButtonProps = {
	onChange: (id: string) => void;
	isSelected?: boolean;
	id: string;
	inHistory?: boolean;
};

export default function SelectorButton({
	onChange,
	id,
	isSelected,
	inHistory,
}: PageButtonProps) {
	const [isClicked, setIsClicked] = React.useState(false);

	return (
		<button
			className="w-full h-max flex justify-between text-main-color-black px-[15px] text-sm font-normal py-[11.5px] group"
			role="button"
			onClick={() => {
				if (onChange) onChange(id);
				if (isSelected) setIsClicked(false);
			}}
			onMouseLeave={() => {
				if (isSelected) {
					setIsClicked(true);
				}
			}}
		>
			{id === "all" ? `All pages` : `Page ${id}`}

			{/* Checkbox */}
			<div className="relative flex items-center">
				<input
					type="checkbox"
					className="peer sr-only"
					checked={isSelected}
					onChange={(e) => {
						e.stopPropagation();
						if (onChange) onChange(id);
					}}
					onClick={() => setIsClicked(false)}
				/>
				<div
					className={`w-[23px] h-[23px] overflow-hidden border rounded-md flex items-center justify-center transition-all duration-200 group-hover:border-borders-gray-secondary group-active:shadow-[0_0_0_4px_rgb(233, 240, 254)] ${
						isSelected
							? `bg-[#3B82F6] border-[#3B82F6] ${
									isClicked ? "group-hover:bg-white" : ""
							  }`
							: "bg-white border-borders-gray-main"
					}`}
				>
					<Check
						strokeWidth={1}
						className={`opacity-0 w-full transition-all duration-200 group-hover:opacity-100 ${
							isSelected
								? "group-hover:opacity-0 text-white opacity-100"
								: inHistory
								? "group-hover:text-transparent group-active:text-borders-gray"
								: "group-hover:text-borders-gray-tertiary"
						}`}
					/>
				</div>
			</div>
		</button>
	);
}
