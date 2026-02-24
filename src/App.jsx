import "./App.css"
import { TodoAction } from "./Action"

function App() {
    const { todolist,
        addNewValue,
        isEditing,
        handleDelete,
        handleEdit,
        handleSubmit,
        handleChange, } = TodoAction()

    return (
        <div className="page">
            <div className="card">

                <h1 className="title">Todo List</h1>

                <form className="form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={addNewValue.name}
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={addNewValue.email}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={addNewValue.password}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="phone"
                        placeholder="Phone"
                        value={addNewValue.phone}
                        onChange={handleChange}
                    />

                    <button className="add-btn" type="submit">
                        {isEditing ? "Edit Todo" : "Add Todo"}
                    </button>

                </form>

                <div className="list">
                    {todolist.map((item, index) => (
                        <div className="todo-item" key={index}>
                            <div className="todo-info">
                                <p><b>Name:</b> {item.name}</p>
                                <p><b>Email:</b> {item.email}</p>
                                <p><b>Password:</b> ***</p>
                                <p><b>Phone:</b> {item.phone}</p>
                            </div>

                            <div className="todo-actions">
                                <button className="edit-btn"
                                    onClick={() => {
                                        handleEdit(item, index)
                                    }}
                                >Edit
                                </button>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(index)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default App
