import React, { useState } from "react";
import AddTask from "./AddTask";
import EditTask from "./EditTask";
import "./TaskList.css";
import Navbar from "./Navbar";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [selectedTasks, setSelectedTasks] = useState(new Set());
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleAddTask = (task) => {
    const newTask = {
      id: `T-${String(tasks.length + 1).padStart(5, "0")}`,
      ...task,
    };
    setTasks([...tasks, newTask]);
  };

  const handleEditTask = (editedTask) => {
    setTasks(tasks.map((t) => (t.id === editedTask.id ? editedTask : t)));
  };

  const toggleTaskSelection = (taskId) => {
    const updated = new Set(selectedTasks);
    updated.has(taskId) ? updated.delete(taskId) : updated.add(taskId);
    setSelectedTasks(updated);
  };

  const openDeleteModal = () => {
    if (selectedTasks.size === 0) {
      alert("Please select tasks to delete.");
      return;
    }
    setIsDeleteModalOpen(true);
  };

  const deleteSelectedTasks = () => {
    setTasks(tasks.filter((t) => !selectedTasks.has(t.id)));
    setSelectedTasks(new Set());
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="tasklist-wrapper">

      {/* NAVBAR AT TOP */}
      <Navbar />

      <div className="tasklist-container">
        <h1 className="page-title">Task List</h1>

        <div className="tasklist-actions">
          <button
            className="add-task-btn"
            onClick={() => setIsAddModalOpen(true)}
          >
            + Add Task
          </button>

          <button className="delete-task-btn" onClick={openDeleteModal}>
            Delete Selected
          </button>
        </div>

        <table className="task-table">
          <thead>
            <tr>
              <th></th>
              <th>ID</th>
              <th>Name</th>
              <th className="email-header">Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Start</th>
              <th>End</th>
              <th>Total Hours</th>
              <th>Edit</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedTasks.has(task.id)}
                    onChange={() => toggleTaskSelection(task.id)}
                  />
                </td>

                <td>{task.id}</td>
                <td>{task.name}</td>

                {/* EMAIL FIXED WIDTH + NO WRAP */}
                <td className="email-cell">{task.email}</td>

                <td>{task.phone}</td>
                <td>{task.status}</td>
                <td>{task.startTime}</td>
                <td>{task.endTime}</td>
                <td>{task.totalTime ? task.totalTime.toFixed(2) : "0.00"}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => {
                      setTaskToEdit(task);
                      setIsEditModalOpen(true);
                    }}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD MODAL */}
      <AddTask
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddTask={handleAddTask}
      />

      {/* EDIT MODAL */}
      <EditTask
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onEditTask={handleEditTask}
        taskToEdit={taskToEdit}
      />

      {/* DELETE CONFIRM MODAL */}
      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h2>Confirm Delete</h2>

            <ul>
              {Array.from(selectedTasks).map((id) => {
                const task = tasks.find((t) => t.id === id);
                return <li key={id}>{task?.name}</li>;
              })}
            </ul>

            <div className="modal-actions">
              <button className="confirm-btn" onClick={deleteSelectedTasks}>
                Confirm
              </button>
              <button
                className="cancel-btn"
                onClick={() => setIsDeleteModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
