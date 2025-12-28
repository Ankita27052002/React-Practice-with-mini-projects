const SelectInput = ({
    name, value, options, onChange, error
}) => {
    return (
        <>
            <div>
                <select name={name} value={value}>
                    <option value="">Select</option>
                    {options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
                {error && <p>{error}</p>}
            </div>
        </>
    );
};

export default SelectInput;