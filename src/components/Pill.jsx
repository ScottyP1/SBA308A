const Pill = ({ data }) => {
    const label = typeof data === 'string'
        ? data
        : data && typeof data === 'object'
            ? `${data.Source ?? 'Source'}: ${data.Value ?? 'N/A'}`
            : 'N/A';

    return (
        <div className="bg-blue-500/40 rounded-lg p-2 text-center">
            <span>{label}</span>
        </div>
    )
}



export default Pill;
