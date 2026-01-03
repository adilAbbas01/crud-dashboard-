import { useState } from "react";
import FieldSelector from "./components/FieldSelector";
import CrudForm from "./components/CrudForm";
import CrudTable from "./components/CrudTable";

// all possible columns
const columnList = [
  "name",
  "email",
  "phone",
  "age",
  "gender",
  "address",
  "city",
  "state",
  "country",
  "role",
];

function App() {
  // selected columns
  const [activeFields, setActiveFields] = useState([]);

  // table records
  const [tableData, setTableData] = useState([]);

  // index for edit
  const [editRowIndex, setEditRowIndex] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">
        Project CRUD Dashboard
      </h1>

      {/* select columns */}
      <FieldSelector
        fields={columnList}
        activeFields={activeFields}
        setActiveFields={setActiveFields}
      />

      {/* show form & table only if fields selected */}
      {activeFields.length > 0 && (
        <>
          <CrudForm
            fields={activeFields}
            data={tableData}
            setData={setTableData}
            editIndex={editRowIndex}
            setEditIndex={setEditRowIndex}
          />

          <CrudTable
            fields={activeFields}
            dataList={tableData}
            setDataList={setTableData}
            setEditIndex={setEditRowIndex}
          />
        </>
      )}
    </div>
  );
}

export default App;
