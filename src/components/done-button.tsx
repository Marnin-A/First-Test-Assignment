type DoneButtonProps = {
	onClick: () => void;
};

export default function DoneButton({ onClick }: DoneButtonProps) {
	return (
		<div className="px-[15px] py-2.5">
			<button
				className="w-full h-10 rounded text-sm font-normal bg-website-color-orange hover:bg-light-website-color-orange cursor-pointer"
				onClick={onClick}
			>
				Done
			</button>
		</div>
	);
}
