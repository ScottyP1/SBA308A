import Pill from "./Pill";


const PillSection = ({ label, data }) => {
    const normalized = typeof data === 'string'
        ? data.split(',').map((s) => s.trim()).filter(Boolean)
        : data;

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-2xl text-gray-400">{label}</h2>
            <div className="flex gap-4 justify-start items-center gap-4">
                {Array.isArray(normalized)
                    ? normalized.map((item, index) => <Pill data={item} key={item?.Source ?? item ?? index} />)
                    : <Pill data={normalized} />
                }
            </div>
        </div>
    )
}

export default PillSection;
