import React, { useEffect, useState } from 'react';

function App() {
  // All state must be inside the function component
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  
  // Use the /api prefix for the Vite proxy
  const API_URL = "/api/students";

  // 1. Fetch Students from Backend
  const fetchStudents = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error("Failed to fetch:", err);
    }
  };

  useEffect(() => { 
    fetchStudents(); 
  }, []);

  // 2. Delete Student Logic
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchStudents(); // Refresh the list
    }
  };

  // 3. Open Update Modal
  const handleUpdate = (student) => {
    setCurrentStudent({ ...student }); 
    setIsModalOpen(true);
  };

  // 4. Save Updated Student to Database
  const handleSaveUpdate = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_URL}/${currentStudent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentStudent)
      });
      setIsModalOpen(false);
      fetchStudents(); 
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#e0e0e0', margin: 0 }}>
      
      {/* Top Header Bar */}
      <div style={{ 
        backgroundColor: 'indigo', 
        padding: '10px 2rem', 
        display: 'flex', 
        alignItems: 'center' 
      }}>
        <h3 style={{ margin: 0, color: 'white', fontSize: '1rem', fontWeight: 'bold' }}>
          SCHOOL V1.0
        </h3>
      </div>

      {/* Main Content Area */}
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        
        <h1 style={{ textAlign: 'left', marginBottom: '2rem', color: '#333', fontSize: '1.5rem' }}>
          STUDENTS
        </h1>
        
        {/* Student Table */}
        <div style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff' }}>
            <thead>
              <tr style={{ background: '#333', color: '#fff' }}>
                <th>#</th>
                <th>ID No.</th>
                <th>Last Name</th>
                <th>First Name</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, index) => (
                <tr key={s.id}>
                  <td style={{ textAlign: 'center' }}>{index + 1}</td>
                  <td style={{ textAlign: 'center' }}>{s.idno}</td>
                  <td>{s.lastname}</td>
                  <td>{s.firstname}</td>
                  <td style={{ textAlign: 'center' }}>{s.course}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button onClick={() => handleUpdate(s)} style={{ cursor: 'pointer' }}>✏️</button>
                    <button 
                      onClick={() => handleDelete(s.id)} 
                      style={{ marginLeft: '10px', color: 'red', cursor: 'pointer' }}
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Update Modal UI */}
        {isModalOpen && currentStudent && (
          <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center',
            zIndex: 1000
          }}>
            <form onSubmit={handleSaveUpdate} style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', minWidth: '350px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
              <h2 style={{ marginTop: 0 }}>Edit Student Details</h2>
              
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontWeight: 'bold' }}>ID Number:</label>
                <input 
                  disabled
                  style={{ width: '100%', padding: '8px', marginTop: '5px', backgroundColor: '#eee', border: '1px solid #ccc' }}
                  value={currentStudent.idno} 
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontWeight: 'bold' }}>Last Name:</label>
                <input 
                  required
                  style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                  value={currentStudent.lastname} 
                  onChange={(e) => setCurrentStudent({...currentStudent, lastname: e.target.value})}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontWeight: 'bold' }}>First Name:</label>
                <input 
                  required
                  style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                  value={currentStudent.firstname} 
                  onChange={(e) => setCurrentStudent({...currentStudent, firstname: e.target.value})}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '8px 16px' }}>Cancel</button>
                <button type="submit" style={{ backgroundColor: 'indigo', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;