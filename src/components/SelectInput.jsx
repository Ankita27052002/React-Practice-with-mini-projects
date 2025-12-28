const SelectInput = ({
    name, value, options, onChange, error
}) => {
    return (
        <>
            <div>
                <select 
                    name={name} 
                    value={value}
                    onChange={onChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                >
                    <option value="">Select</option>
                    {options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
        </>
    );
};

export default SelectInput;