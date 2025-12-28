const SubmittedData = ({data}) => {
    return (
        <>
            <h3 className="text-xl font-semibold mt-8 mb-4 text-gray-800">Submitted Data</h3>
            <ul className="space-y-2">
                {Object.entries(data).map(([key, value]) => (
                    <li key={key} className="text-gray-700">
                        <strong className="capitalize">{key}:</strong> {value}
                    </li>
                ))}
            </ul>
        </>
    );
};

export default SubmittedData;