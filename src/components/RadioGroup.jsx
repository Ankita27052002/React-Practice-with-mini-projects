const RadioGroup = ({name, options, onChange, error}) => {
    return (
        <>
            <div>
                {options.map((option) => (
                    <label key={option}>
                        <input 
                            type="radio" 
                            name={name}
                            value={option}
                            onChange={onChange}
                        />
                        {option}

                    </label>
                ))}
                {error && <p>{error}</p>}
            </div>
        </>
    );
};

export default RadioGroup;