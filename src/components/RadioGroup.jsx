const RadioGroup = ({name, options, onChange, error}) => {
    return (
        <>
            <div>
                <div className="flex gap-6">
                    {options.map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer">
                            <input 
                                type="radio" 
                                name={name}
                                value={option}
                                onChange={onChange}
                                className="w-4 h-4 text-blue-600"
                            />
                            <span className="text-gray-700">{option}</span>
                        </label>
                    ))}
                </div>
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
        </>
    );
};

export default RadioGroup;