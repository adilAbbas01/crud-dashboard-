function FieldSelector(props) {
  const { fields, activeFields, setActiveFields } = props;

  // checkbox change handler
  const handleCheck = (fieldName) => {
    if (activeFields.indexOf(fieldName) !== -1) {
      // remove field
      const updatedFields = activeFields.filter(
        (item) => item !== fieldName
      );
      setActiveFields(updatedFields);
    } else {
      // add field
      setActiveFields([...activeFields, fieldName]);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-semibold mb-2">Choose Columns</h3>

      <div className="grid grid-cols-2 gap-2">
        {fields.map((field) => (
          <label
            key={field}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={activeFields.includes(field)}
              onChange={() => handleCheck(field)}
            />
            <span>{field.toUpperCase()}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default FieldSelector;
