export function EmptyFav() {
    return (
        <div className="p-8 items-center text-center flex flex-col gap-5 justify-center text-black">
            <h2 className="text-xl">No favorites yet</h2>
            <p className="text-base opacity-70">
                Click the heart icon on any item to add it to your favorites
            </p>
        </div>
    );
}
