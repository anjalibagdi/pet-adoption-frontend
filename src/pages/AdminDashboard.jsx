import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Plus, Trash2, Edit2, CheckCircle, XCircle } from 'lucide-react';
import api from '../utils/api';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('pets');
  const [pets, setPets] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showPetModal, setShowPetModal] = useState(false);
  const [petForm, setPetForm] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    description: '',
    imageUrl: '',
    status: 'available',
    price: '',
    gender: '',
    vaccinated: '',
    location: ''
  });
  const [editingPet, setEditingPet] = useState(null);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'pets') {
        const { data } = await api.get('/pets?limit=100');
        setPets(data.pets);
      } else {
        const { data } = await api.get('/applications');
        setApplications(data);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleSubmitPet = async (e) => {
    e.preventDefault();
    try {
      if (editingPet) {
        await api.put(`/pets/${editingPet._id}`, petForm);
      } else {
        await api.post('/pets', petForm);
      }
      closeModal();
      fetchData();
    } catch (error) {
      console.error('Failed to save pet', error);
      alert('Error saving pet');
    }
  };

  const openEditModal = (pet) => {
    setEditingPet(pet);
    setPetForm({
      name: pet.name || '',
      species: pet.species || '',
      breed: pet.breed || '',
      age: pet.age || '',
      description: pet.description || '',
      imageUrl: pet.imageUrl || '',
      status: pet.status || 'available',
      price: pet.price || '',
      gender: pet.gender || '',
      vaccinated: pet.vaccinated || '',
      location: pet.location || '',
    });
    setShowPetModal(true);
  };

  const closeModal = () => {
    setShowPetModal(false);
    setEditingPet(null);
    setPetForm({ name: '', species: '', breed: '', age: '', description: '', imageUrl: '', status: 'available', price: '', gender: '', vaccinated: false, location: '' });
  };

  const handleDeletePet = async (id) => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      try {
        await api.delete(`/pets/${id}`);
        fetchData();
      } catch (error) {
        console.error('Failed to delete pet', error);
      }
    }
  };

  const handleUpdateApplication = async (id, status) => {
    try {
      await api.put(`/applications/${id}/status`, { status });
      fetchData();
    } catch (error) {
      console.error('Failed to update application', error);
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Admin Controls</h1>
          <p className="mt-1 text-gray-500">Manage pets and adoption applications.</p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('pets')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'pets' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Manage Pets
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'applications' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Applications
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>
      ) : activeTab === 'pets' ? (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button onClick={() => { setEditingPet(null); setShowPetModal(true); }} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
              <Plus className="h-5 w-5 mr-1" /> Add New Pet
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pet Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Species / Breed</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vacinated</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {pets.map((pet) => (
                  <tr key={pet._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gray-200 overflow-hidden">
                          <img src={pet.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'} className="h-full w-full object-cover" alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{pet.name}</div>
                          <div className="text-sm text-gray-500">{pet.age} yrs</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{pet.species}</div>
                      <div className="text-sm text-gray-500">{pet.breed}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{pet.price}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{pet.gender}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{pet.vaccinated ? 'Yes' : 'No'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{pet.location}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${pet.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {pet.status === 'available' ? 'Available' : 'Adopted'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => openEditModal(pet)} className="text-blue-600 hover:text-blue-900 p-2"><Edit2 className="h-5 w-5" /></button>
                      <button onClick={() => handleDeletePet(pet._id)} className="text-red-600 hover:text-red-900 p-2"><Trash2 className="h-5 w-5" /></button>
                    </td>
                  </tr>
                ))}
                {pets.length === 0 && <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">No pets in the system. Add one!</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pet</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact Info</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{app.user?.name || 'Unknown User'}</div>
                    <div className="text-sm text-gray-500">{app.user?.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{app.pet?.name || 'Unknown Pet'}</div>
                    <div className="text-sm text-gray-500">{app.pet?.species}</div>
                    <div className="text-xs text-blue-600 cursor-pointer" title={app.applicantInfo?.experience}>Hover to see experience</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{app.applicantInfo?.phone || 'N/A'}</div>
                    <div className="text-sm text-gray-500 truncate w-32" title={app.applicantInfo?.address}>{app.applicantInfo?.address || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${app.status === 'approved' ? 'bg-green-100 text-green-800' : app.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm flex justify-end space-x-2">
                    {app.status === 'pending' && (
                      <>
                        <button onClick={() => handleUpdateApplication(app._id, 'approved')} className="text-green-600 hover:text-green-900 p-2 bg-green-50 rounded-full" title="Approve">
                          <CheckCircle className="h-5 w-5" />
                        </button>
                        <button onClick={() => handleUpdateApplication(app._id, 'rejected')} className="text-red-600 hover:text-red-900 p-2 bg-red-50 rounded-full" title="Reject">
                          <XCircle className="h-5 w-5" />
                        </button>
                      </>
                    )}
                    {app.status !== 'pending' && <span className="text-gray-400 text-sm">Resolved</span>}
                  </td>
                </tr>
              ))}
              {applications.length === 0 && <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No applications found.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {showPetModal && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">{editingPet ? 'Edit Pet' : 'Add New Pet'}</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><XCircle className="h-6 w-6" /></button>
            </div>
            <form onSubmit={handleSubmitPet} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" required value={petForm.name} onChange={e => setPetForm({ ...petForm, name: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Species</label>
                  <select required value={petForm.species} onChange={e => setPetForm({ ...petForm, species: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select Species</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Breed</label>
                  <input type="text" required value={petForm.breed} onChange={e => setPetForm({ ...petForm, breed: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age (yrs)</label>
                  <input type="number" required value={petForm.age} onChange={e => setPetForm({ ...petForm, age: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                  <input
                    type="number"
                    required
                    value={petForm.price}
                    onChange={(e) => setPetForm({ ...petForm, price: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    required
                    value={petForm.location}
                    onChange={(e) => setPetForm({ ...petForm, location: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>

                  <div className="flex space-x-4 mt-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="male"
                        checked={petForm.gender === 'male'}
                        onChange={(e) => setPetForm({ ...petForm, gender: e.target.value })}
                      />
                      <span className="ml-2">Male</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="female"
                        checked={petForm.gender === 'female'}
                        onChange={(e) => setPetForm({ ...petForm, gender: e.target.value })}
                      />
                      <span className="ml-2">Female</span>
                    </label>
                  </div>


                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vaccinated</label>

                  <div className="flex space-x-4 mt-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="true"
                        checked={petForm.vaccinated === true}
                        onChange={() => setPetForm({ ...petForm, vaccinated: true })}
                      />
                      <span className="ml-2">Yes</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="false"
                        checked={petForm.vaccinated === false}
                        onChange={() => setPetForm({ ...petForm, vaccinated: false })}
                      />
                      <span className="ml-2">No</span>
                    </label>
                  </div>
                </div>
                {editingPet && (
                  <div className="col-span-2 sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select required value={petForm.status} onChange={e => setPetForm({ ...petForm, status: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                      <option value="available">Available</option>
                      <option value="adopted">Adopted</option>
                    </select>
                  </div>
                )}
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
                  <input type="url" value={petForm.imageUrl} onChange={e => setPetForm({ ...petForm, imageUrl: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="https://..." />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea required value={petForm.description} onChange={e => setPetForm({ ...petForm, description: e.target.value })} rows="3" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3 border-t border-gray-50 mt-4">
                <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 border border-transparent">
                  {editingPet ? 'Update Pet' : 'Save Pet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
