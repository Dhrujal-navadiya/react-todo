import { useState, useEffect } from "react";

export function TodoAction() {
  const [addNewValue, setAddNewValue] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const [todolist, setTodolist] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  console.log("isEditing", isEditing);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("todos");
    if (data) {
      setTodolist(JSON.parse(data));
    }
  }, []);

  console.log("addNewValue", addNewValue);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddNewValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e, editMode = false) => {
    e.preventDefault();

    const existingTodos = JSON.parse(localStorage.getItem("todos")) || [];

    let updatedTodos = [];

    if (isEditing) {
      updatedTodos = existingTodos.map((item, index) =>
        index === editIndex ? addNewValue : item,
      );

      setIsEditing(false);
      setEditIndex(null);
    } else {
      updatedTodos = [...existingTodos, addNewValue];
    }

    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodolist(updatedTodos);
    setAddNewValue({
      name: "",
      email: "",
      password: "",
      phone: "",
    });
  };

  const handleEdit = (item, index) => {
    console.log("item", item);
    setAddNewValue({
      name: item.name,
      email: item.email,
      password: item.password,
      phone: item.phone,
    });
    setEditIndex(index);
    setIsEditing(true);
  };

  const handleDelete = (index) => {
    const updated = todolist.filter((item, i) => i !== index);
    setTodolist(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  };

  return {
    todolist,
    addNewValue,
    isEditing,
    handleDelete,
    handleEdit,
    handleSubmit,
    handleChange,
  };
}
