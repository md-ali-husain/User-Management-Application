import React, { useState, useEffect } from "react";
import "./EditTask.css";

const EditTask = ({ isOpen, onClose, onEditTask, taskToEdit }) => {
  const [loading, setLoading] = useState(false);

  const [task, setTask] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    status: "Pending",
    startTime: "",
    endTime: "",
  });

  useEffect(() => {
    if (taskToEdit) {
      setTask({ ...taskToEdit });
      setLoading(false);
    }
  }, [taskToEdit]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setTask({ ...task, [field]: value });
  };

  const calculateTotalTime = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return (endDate - startDate) / (1000 * 60 * 60);
  };

  const handleSave = () => {
    if (!task.name || !task.email || !task.phone || !task.startTime || !task.endTime) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true); // START spinner

    setTimeout(() => {
      const updatedTask = {
        ...task,
        totalTime: calculateTotalTime(task.startTime, task.endTime),
      };

      onEditTask(updatedTask);
      setLoading(false);
      onClose();
    }, 1500); // simulate request
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">

        {/* SPINNER OVERLAY */}
        {loading && (
          <div className="modal-loading-overlay">
            <div className="big-spinner"></div>
          </div>
        )}

        <h2>Edit Task</h2>

        <div className="form-group">
          <label>Name</label>
          <input
            disabled={loading}
            value={task.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            disabled={loading}
            value={task.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            disabled={loading}
            value={task.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            disabled={loading}
            value={task.status}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Finished">Finished</option>
          </select>
        </div>

        <div className="form-group">
          <label>Start Time</label>
          <input
            disabled={loading}
            type="datetime-local"
            value={task.startTime}
            onChange={(e) => handleChange("startTime", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>End Time</label>
          <input
            disabled={loading}
            type="datetime-local"
            value={task.endTime}
            onChange={(e) => handleChange("endTime", e.target.value)}
          />
        </div>

        <div className="modal-actions">
          <button className="add-task-btn" onClick={handleSave} disabled={loading}>
            Save
          </button>
          <button className="cancel-btn" onClick={onClose} disabled={loading}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditTask;
