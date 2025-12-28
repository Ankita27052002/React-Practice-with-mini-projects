import { useFormState } from "./custom-hooks/useFormState"
import { useValidation } from "./custom-hooks/useValidation";
import { useLocalStorage } from "./custom-hooks/useLocalStorage";
import TextInput from "./components/TextInput";
import SelectInput from "./components/SelectInput";
import RadioGroup from "./components/RadioGroup";
import TextArea from "./components/TextArea";
import FileInput from "./components/FileInput";
import SubmittedData from "./components/SubmittedData";

const Form = () => {
    const {values, handleChange} = useFormState();
    const {errors, validate} = useValidation();
    const {storedData, saveData} = useLocalStorage("formData");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!validate(values)) return;

        saveData({
            ...values,
            file: values.file.name,
        });
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Name</label>
                <TextInput
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Name"
                    error={errors.name}
                />

                <label htmlFor="">Email</label>
                <TextInput
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="Email"
                    error={errors.email}
                />

                <label htmlFor="">Password</label>
                <TextInput
                    type="password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    placeholder="Password"
                    error={errors.password}
                />

                <label htmlFor="">Age</label>
                <TextInput
                    type="number"
                    name="age"
                    value={values.age}
                    onChange={handleChange}
                    placeholder="Age"
                    error={errors.age}
                />

                <label htmlFor="">Gender</label>
                <RadioGroup
                    name="gender"
                    options={["Male","Female"]}
                    onChange={handleChange}
                    error={errors.gender}
                />

                <label htmlFor="">Country</label>
                <SelectInput
                    name="country"
                    value={values.country}
                    options={["India", "USA", "UK"]}
                    onChange={handleChange}
                    error={errors.country}
                />

                <label htmlFor="">Address</label>
                <TextArea
                    name="address"
                    value={values.address}
                    onChange={handleChange}
                    placeholder="Address"
                    error={errors.address}
                />

                <label htmlFor="">Upload File</label>
                <FileInput
                    onChange={handleChange}
                    error={errors.file}
                />

                <button type="submit">Submit</button>
            </form>

            {storedData && <SubmittedData data={storedData}/>}
        </div>
    );
};

export default Form;