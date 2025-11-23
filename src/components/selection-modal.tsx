type SelectionModalProps = {
	isOpen: boolean;
	selectedPages: Set<string>;
};

export default function SelectionModal({
	isOpen,
	selectedPages,
}: SelectionModalProps) {
	if (!isOpen) return null;

	return (
		<div className="absolute inset-0 flex items-center justify-center z-50 rounded-md backdrop-blur-sm bg-white/30">
			<div className="bg-linear-to-r from-pink-500 via-red-500 to-yellow-500 p-0.5 rounded-lg shadow-2xl animate-in fade-in zoom-in duration-300 mx-4">
				<div className="bg-white p-6 rounded-md w-full text-center min-w-[250px]">
					<h3 className="text-xl font-bold mb-3 bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-violet-500">
						Selection Saved!
					</h3>
					<p className="text-gray-600 mb-4 text-sm">You have selected:</p>
					<div className="flex flex-wrap gap-2 justify-center max-h-[150px] overflow-y-auto">
						{selectedPages.size > 0 ? (
							Array.from(selectedPages)
								.sort()
								.map((page) => (
									<span
										key={page}
										className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-full text-xs font-medium"
									>
										Page {page}
									</span>
								))
						) : (
							<span className="text-gray-400 italic text-sm">
								No pages selected
							</span>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
