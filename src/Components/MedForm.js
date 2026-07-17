import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

function MedForm({ onAddMedication }) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');
  const [priority, setPriority] = useState('medium'); // New State!

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !dosage || !time) {
      alert('Please fill out all fields!');
      return;
    }

    const newMed = {
      id: Date.now(),
      name,
      dosage,
      time,
      priority, // Adding our custom priority value
      status: 'pending'
    };

    onAddMedication(newMed);
    setName('');
    setDosage('');
    setTime('');
    setPriority('medium');
  };

  return (
    <div className="card">
      <h2>
        <PlusCircle size={22} color="var(--primary)" />
        Add Medication
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Medication Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g., Crocin"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Dosage details</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g., 1 tablet after meals"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Scheduled Time</label>
          <input
            type="time"
            className="form-control"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        {/* New Creative Dropdown Field */}
        <div className="form-group">
          <label>Priority Level</label>
          <select 
            className="form-control" 
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority (Critical)</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">
          Add to Daily List
        </button>
      </form>
    </div>
  );
}

export default MedForm;