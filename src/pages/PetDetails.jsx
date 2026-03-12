import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Heart, ArrowLeft, CheckCircle } from 'lucide-react';
import api from '../utils/api';

const PetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [experience, setExperience] = useState('');

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const { data } = await api.get(`/pets/${id}`);
        console.log("pet details", data)
        setPet(data);
      } catch (error) {
        setError('Failed to load pet details');
      }
      setLoading(false);
    };
    fetchPet();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setApplying(true);
    try {
      await api.post('/applications', {
        pet: pet._id,
        applicantInfo: { phone, address, experience }
      });
      setSuccess('Adoption application submitted successfully!');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    }
    setApplying(false);
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading pet details...</div>;
  if (!pet) return <div className="text-center py-20 text-red-500">{error || 'Pet not found'}</div>;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to pets
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
        {/* Image Section */}
        <div className="w-full lg:w-1/2 h-96 lg:h-auto bg-gray-200 relative">
          <img
            src={pet.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'}
            alt={pet.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{pet.name}</h1>
              <p className="text-lg text-gray-500 font-medium">{pet.breed} • {pet.age} years old</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">

              {/* Price */}
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-gray-500">Price</p>
                <p className="font-semibold text-gray-900">Rs.{pet.price}</p>
              </div>

              {/* Gender */}
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-gray-500">Gender</p>
                <p className="font-semibold text-gray-900 capitalize">{pet.gender}</p>
              </div>

              {/* Vaccinated */}
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-gray-500">Vaccinated</p>
                <p className={`font-semibold ${pet.vaccinated ? 'text-green-600' : 'text-red-500'}`}>
                  {pet.vaccinated ? 'Yes' : 'No'}
                </p>
              </div>

              {/* Location */}
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-gray-500">Location</p>
                <p className="font-semibold text-gray-900">{pet.location}</p>
              </div>

            </div>
            <span className={`px-4 py-2 text-sm font-bold rounded-full ${pet.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {pet.status === 'available' ? 'Available' : 'Adopted'}
            </span>
          </div>

          <div className="prose text-gray-600 mb-8 border-t border-b border-gray-100 py-6 my-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">About {pet.name}</h3>
            <p className="leading-relaxed">{pet.description}</p>
          </div>

          {/* Application Form */}
          {pet.status === 'available' && !success && (
            <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Heart className="h-5 w-5 text-blue-500 mr-2" />
                Apply to Adopt {pet.name}
              </h3>

              {!user ? (
                <p className="text-gray-600">Please <Link to="/login" className="text-blue-600 font-medium">login</Link> to apply for adoption.</p>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  {error && <div className="text-red-500 text-sm bg-red-50 p-3 rounded">{error}</div>}
                  <div>
                    <input type="text" required placeholder="Phone Number" className="w-full p-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-blue-500" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                  <div>
                    <input type="text" required placeholder="Address" className="w-full p-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-blue-500" value={address} onChange={e => setAddress(e.target.value)} />
                  </div>
                  <div>
                    <textarea required placeholder="Experience with pets (if any)" rows="3" className="w-full p-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-blue-500 resize-none" value={experience} onChange={e => setExperience(e.target.value)}></textarea>
                  </div>
                  <button type="submit" disabled={applying} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-70">
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </div>
          )}

          {success && (
            <div className="bg-green-50 rounded-2xl p-6 border border-green-100 text-center flex flex-col items-center">
              <CheckCircle className="h-10 w-10 text-green-500 mb-2" />
              <h3 className="text-lg font-bold text-green-800 mb-1">Application Sent!</h3>
              <p className="text-green-700">{success}</p>
              <Link to="/dashboard" className="mt-4 inline-block bg-white text-green-700 border border-green-300 rounded px-4 py-2 text-sm font-medium hover:bg-green-50 transition-colors">View My Applications</Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PetDetails;
