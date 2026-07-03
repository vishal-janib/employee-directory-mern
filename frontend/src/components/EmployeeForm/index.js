import { useState, useEffect } from "react";
import EmployeeList from "../EmployeesList";
import axios from "axios";

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
  });
  const [employeeData, setEmployeeData] = useState([]);
  const [copyEmployeeData, setCopyEmployeeData] = useState([]);
  const [message, setMessage] = useState("");

  const setName = (e) => setFormData({ ...formData, name: e.target.value });
  const setEmail = (e) => setFormData({ ...formData, email: e.target.value });
  const setDepartment = (e) =>
    setFormData({ ...formData, department: e.target.value });

  const fetchEmployees = async () => {
    const response = await axios.get("http://localhost:5000/employees");
    setEmployeeData(response.data);
    setCopyEmployeeData(response.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/employees/${id}`);
    fetchEmployees();
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await axios.post("http://localhost:5000/employees", formData);
    } catch (error) {
      setMessage(error.response.data.message);
    }
    fetchEmployees();
    setFormData({
      name: "",
      email: "",
      department: "",
    });
  };

  const onChangeSearch = (e) => {
    const searchEmployee = copyEmployeeData.filter((eachItem) =>
      eachItem.name.toLowerCase().includes(e.target.value.toLowerCase()),
    );
    setEmployeeData(searchEmployee);
  };

  return (
    <div>
      <div>
        <label htmlFor="searchInput">Search By Name</label>
        <input id="seacrhInput" type="search" onChange={onChangeSearch} />
      </div>
      <form onSubmit={onSubmitForm}>
        <label htmlFor="inputName">Enter Your Name</label>
        <input
          id="inputName"
          type="text"
          value={formData.name}
          onChange={setName}
          required
        />
        <label htmlFor="inputEmail">Enter Your Email</label>
        <input
          id="inputEmail"
          type="email"
          value={formData.email}
          onChange={setEmail}
          required
        />
        <label htmlFor="inputDepartment">Enter Your Department</label>
        <input
          id="inputDepartment"
          type="text"
          value={formData.department}
          onChange={setDepartment}
          required
        />

        <button>Submit</button>
      </form>
      {message && <p>{message}</p>}
      <div>
        <EmployeeList employeeData={employeeData} deleteItem={deleteItem} />
      </div>
    </div>
  );
};

export default EmployeeForm;
