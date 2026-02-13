import DataCard from "./DataCard";

const DataGrid = ({ data, favoriteIds, addFavorite }) => {
    return (
        <>
            <div className="flex gap-4 flex-wrap justify-center items-center">
                {data.map((item) => (
                    <DataCard
                        data={item}
                        key={item.imdbID}
                        favoriteIds={favoriteIds}
                        addFavorite={addFavorite}
                    />
                ))}
            </div>
        </>
    )
}

export default DataGrid;
