const SubmittedData = ({data}) => {
    return (
        <>
            <h3>Submitted Data</h3>
            <ul>
                {Object.entries(data).map(([key, value]) => (
                    <li value={key}>
                        <strong>{key}</strong> {value}
                    </li>
                ))}
            </ul>
        </>
    );
};

export default SubmittedData;