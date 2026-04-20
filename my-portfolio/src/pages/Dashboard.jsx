import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8081';

const Dashboard = () => {
  const navigate = useNavigate();
  const [adminPass, setAdminPass] = useState('');
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState('');
  const [tableData, setTableData] = useState([]);
  const [tableStructure, setTableStructure] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formData, setFormData] = useState({});

  // Get admin password from localStorage
  useEffect(() => {
    const storedPass = localStorage.getItem('adminPass');
    if (storedPass) {
      setAdminPass(storedPass);
      fetchTables(storedPass);
    } else {
      // If no password stored, prompt for it
      const password = prompt('Enter admin password:');
      if (password) {
        setAdminPass(password);
        localStorage.setItem('adminPass', password);
        fetchTables(password);
      } else {
        navigate('/');
      }
    }
  }, [navigate]);

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'x-admin-pass': adminPass,
  });

  const fetchTables = async (password) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/tables`, {
        headers: {
          'x-admin-pass': password || adminPass,
        },
      });
      
      if (response.status === 401) {
        localStorage.removeItem('adminPass');
        alert('Invalid password. Please try again.');
        navigate('/');
        return;
      }

      if (!response.ok) throw new Error('Failed to fetch tables');
      const data = await response.json();
      setTables(data);
      if (data.length > 0 && !selectedTable) {
        setSelectedTable(data[0]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchTableData = async (tableName) => {
    if (!tableName) return;
    
    try {
      setLoading(true);
      setError('');
      
      // Fetch table data
      const dataResponse = await fetch(`${API_URL}/api/${tableName}`, {
        headers: getHeaders(),
      });
      
      if (dataResponse.status === 401) {
        localStorage.removeItem('adminPass');
        alert('Invalid password. Please try again.');
        navigate('/');
        return;
      }

      if (!dataResponse.ok) throw new Error('Failed to fetch table data');
      const data = await dataResponse.json();
      setTableData(data);

      // Fetch table structure
      const structureResponse = await fetch(`${API_URL}/api/${tableName}/structure`, {
        headers: getHeaders(),
      });
      
      if (!structureResponse.ok) throw new Error('Failed to fetch table structure');
      const structure = await structureResponse.json();
      setTableStructure(structure);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedTable && adminPass) {
      fetchTableData(selectedTable);
    }
  }, [selectedTable, adminPass]);

  const handleDelete = async (row) => {
    if (!confirm('Are you sure you want to delete this row?')) return;

    try {
      // Find primary key
      const primaryKey = tableStructure.find(col => col.Key === 'PRI')?.Field;
      if (!primaryKey) {
        alert('Cannot delete: Table has no primary key');
        return;
      }

      const response = await fetch(`${API_URL}/api/${selectedTable}/${row[primaryKey]}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });

      if (response.status === 401) {
        localStorage.removeItem('adminPass');
        alert('Invalid password. Please try again.');
        navigate('/');
        return;
      }

      if (!response.ok) throw new Error('Failed to delete row');
      
      // Refresh table data
      fetchTableData(selectedTable);
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleEdit = (row) => {
    setEditingRow(row);
    setFormData({ ...row });
    setIsEditModalOpen(true);
  };

  const handleAdd = () => {
    // Initialize form with empty values based on table structure
    const initialData = {};
    tableStructure.forEach(col => {
      if (col.Key !== 'PRI' || col.Extra !== 'auto_increment') {
        initialData[col.Field] = '';
      }
    });
    setFormData(initialData);
    setEditingRow(null);
    setIsAddModalOpen(true);
  };

  const handleSave = async () => {
    try {
      // Find primary key
      const primaryKey = tableStructure.find(col => col.Key === 'PRI')?.Field;
      
      if (editingRow) {
        // Update existing row
        const response = await fetch(
          `${API_URL}/api/${selectedTable}/${editingRow[primaryKey]}`,
          {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(formData),
          }
        );

        if (response.status === 401) {
          localStorage.removeItem('adminPass');
          alert('Invalid password. Please try again.');
          navigate('/');
          return;
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to update row');
        }
      } else {
        // Add new row
        const response = await fetch(`${API_URL}/api/${selectedTable}`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify(formData),
        });

        if (response.status === 401) {
          localStorage.removeItem('adminPass');
          alert('Invalid password. Please try again.');
          navigate('/');
          return;
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to add row');
        }
      }

      setIsAddModalOpen(false);
      setIsEditModalOpen(false);
      setFormData({});
      setEditingRow(null);
      fetchTableData(selectedTable);
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const getColumnValue = (row, column) => {
    const value = row[column];
    if (value === null || value === undefined) return 'NULL';
    if (typeof value === 'object') return JSON.stringify(value);
    return value;
  };

  if (!adminPass) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#000319] text-white pt-20 pb-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-gray-400">Manage your MySQL database tables</p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('adminPass');
              navigate('/');
            }}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Table Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Select Table
          </label>
          <select
            value={selectedTable}
            onChange={(e) => setSelectedTable(e.target.value)}
            className="w-full md:w-64 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {tables.map((table) => (
              <option key={table} value={table}>
                {table}
              </option>
            ))}
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-200">
            {error}
          </div>
        )}

        {/* Add Button */}
        {selectedTable && (
          <div className="mb-4">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 rounded-lg font-semibold transition-opacity"
            >
              + Add New Row
            </button>
          </div>
        )}

        {/* Data Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-400">Loading...</p>
          </div>
        ) : tableData.length > 0 ? (
          <div className="overflow-x-auto bg-slate-900/50 rounded-lg border border-slate-700">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  {tableStructure.map((col) => (
                    <th
                      key={col.Field}
                      className="px-4 py-3 text-left text-sm font-semibold text-gray-300"
                    >
                      {col.Field}
                      {col.Key === 'PRI' && (
                        <span className="ml-2 text-xs text-yellow-400">PK</span>
                      )}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors"
                  >
                    {tableStructure.map((col) => (
                      <td
                        key={col.Field}
                        className="px-4 py-3 text-sm text-gray-300 break-all max-w-xs"
                      >
                        {getColumnValue(row, col.Field)}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(row)}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(row)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : selectedTable ? (
          <div className="text-center py-12 text-gray-400">
            No data found in table "{selectedTable}"
          </div>
        ) : null}

        {/* Add Modal */}
        {isAddModalOpen && (
          <Modal
            title={`Add New Row to ${selectedTable}`}
            formData={formData}
            setFormData={setFormData}
            tableStructure={tableStructure}
            onSave={handleSave}
            onClose={() => {
              setIsAddModalOpen(false);
              setFormData({});
            }}
          />
        )}

        {/* Edit Modal */}
        {isEditModalOpen && (
          <Modal
            title={`Edit Row in ${selectedTable}`}
            formData={formData}
            setFormData={setFormData}
            tableStructure={tableStructure}
            onSave={handleSave}
            onClose={() => {
              setIsEditModalOpen(false);
              setFormData({});
              setEditingRow(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

// Modal Component
const Modal = ({ title, formData, setFormData, tableStructure, onSave, onClose }) => {
  const primaryKey = tableStructure.find(col => col.Key === 'PRI')?.Field;

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const getInputType = (col) => {
    const type = col.Type.toLowerCase();
    if (type.includes('int') || type.includes('float') || type.includes('double') || type.includes('decimal')) {
      return 'number';
    }
    if (type.includes('datetime')) {
      return 'datetime-local';
    }
    if (type.includes('date') && !type.includes('time')) {
      return 'date';
    }
    if (type.includes('time') && !type.includes('date')) {
      return 'time';
    }
    if (type.includes('text') || (type.includes('varchar') && parseInt(type.match(/\d+/)?.[0] || 0) > 100)) {
      return 'textarea';
    }
    return 'text';
  };

  const formatValueForInput = (value, inputType) => {
    if (!value) return '';
    if (inputType === 'datetime-local' && typeof value === 'string') {
      // Convert MySQL datetime format (YYYY-MM-DD HH:MM:SS) to datetime-local format
      return value.replace(' ', 'T').slice(0, 16);
    }
    if (inputType === 'date' && typeof value === 'string') {
      return value.slice(0, 10);
    }
    if (inputType === 'time' && typeof value === 'string') {
      return value.slice(11, 19);
    }
    return value;
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
        </div>
        <div className="p-6 space-y-4">
          {tableStructure.map((col) => {
            // Skip auto-increment primary keys when adding
            if (col.Key === 'PRI' && col.Extra === 'auto_increment' && !formData[primaryKey]) {
              return null;
            }
            
            const inputType = getInputType(col);
            const value = formatValueForInput(formData[col.Field] || '', inputType);

            return (
              <div key={col.Field}>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  {col.Field}
                  {col.Null === 'NO' && (
                    <span className="text-red-400 ml-1">*</span>
                  )}
                  {col.Key === 'PRI' && (
                    <span className="ml-2 text-xs text-yellow-400">(Primary Key)</span>
                  )}
                </label>
                {inputType === 'textarea' ? (
                  <textarea
                    value={value}
                    onChange={(e) => handleInputChange(col.Field, e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    required={col.Null === 'NO'}
                  />
                ) : (
                  <input
                    type={inputType}
                    value={value}
                    onChange={(e) => {
                      let newValue = e.target.value;
                      // Convert datetime-local format back to MySQL format
                      if (inputType === 'datetime-local' && newValue) {
                        newValue = newValue.replace('T', ' ') + ':00';
                      }
                      handleInputChange(col.Field, newValue);
                    }}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required={col.Null === 'NO'}
                    disabled={col.Key === 'PRI' && col.Extra === 'auto_increment'}
                  />
                )}
                <p className="text-xs text-gray-500 mt-1">{col.Type}</p>
              </div>
            );
          })}
        </div>
        <div className="p-6 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 rounded-lg font-semibold transition-opacity"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

