

import React, { useState, useEffect } from "react";
import "./AddTask.css";


const AddTask = ({ isOpen, onClose, onAddTask }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("Pending");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName("");
      setEmail("");
      setPhone("");
      setStatus("Pending");
      setStartTime("");
      setEndTime("");
      setLoading(false);
    }
  }, [isOpen]);

  const calculateTotalTime = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return (endDate - startDate) / (1000 * 60 * 60);
  };

  const handleAddTask = () => {
    if (!name || !email || !phone || !startTime || !endTime) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    const totalTime = calculateTotalTime(startTime, endTime);

    setTimeout(() => {
      onAddTask({
        name,
        email,
        phone,
        status,
        startTime,
        endTime,
        totalTime,
      });

      setLoading(false);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">

        {/* FULL SCREEN CARD SPINNER */}
        {loading && (
          <div className="modal-loading-overlay">
            <div className="big-spinner"></div>
          </div>
        )}

        <h2>Add New Task</h2>

        <div className="form-group">
          <label>Name</label>
          <input disabled={loading} type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input disabled={loading} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input disabled={loading} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Status</label>
          <div className="status-toggle">
            <label>
              <input
                disabled={loading}
                type="radio"
                name="status"
                value="Pending"
                checked={status === "Pending"}
                onChange={(e) => setStatus(e.target.value)}
              />
              Pending
            </label>
            <label>
              <input
                disabled={loading}
                type="radio"
                name="status"
                value="Finished"
                checked={status === "Finished"}
                onChange={(e) => setStatus(e.target.value)}
              />
              Finished
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Start Time</label>
          <input disabled={loading} type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>

        <div className="form-group">
          <label>End Time</label>
          <input disabled={loading} type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </div>

        <div className="modal-actions">
          <button className="add-task-btn" onClick={handleAddTask} disabled={loading}>
            Add Task
          </button>
          <button className="cancel-btn" onClick={onClose} disabled={loading}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddTask;