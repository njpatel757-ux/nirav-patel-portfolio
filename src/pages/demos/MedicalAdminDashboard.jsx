import { useState, useEffect } from 'react';
import { FaHospital, FaCalendarAlt, FaUserMd, FaUsers, FaChartLine, FaPlus, FaEdit, FaTrash, FaEye, FaArrowUp, FaBell, FaSignOutAlt, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const MedicalAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('medicalAdminAuth');
    if (!isAuthenticated) {
      navigate('/demos/medical-admin-login', { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('medicalAdminAuth');
    navigate('/demos/medical-admin-login', { replace: true });
  };

  const stats = [
    { label: 'Today Appointments', value: '34', change: '+8%', color: 'from-blue-500 to-cyan-500', icon: FaCalendarAlt },
    { label: 'Active Doctors', value: '12', change: '+2', color: 'from-green-500 to-emerald-500', icon: FaUserMd },
    { label: 'Total Patients', value: '1,247', change: '+45', color: 'from-purple-500 to-pink-500', icon: FaUsers },
    { label: 'Revenue', value: '₹1.2L', change: '+18%', color: 'from-orange-500 to-red-500', icon: FaChartLine }
  ];

  const appointments = [
    { id: 'APT-501', patient: 'Amit Sharma', doctor: 'Dr. Priya Sharma', time: '10:00 AM', type: 'Cardiology', status: 'Confirmed' },
    { id: 'APT-502', patient: 'Priya Patel', doctor: 'Dr. Rajesh Kumar', time: '11:30 AM', type: 'Orthopedic', status: 'Waiting' },
    { id: 'APT-503', patient: 'Rahul Kumar', doctor: 'Dr. Anita Desai', time: '2:00 PM', type: 'Pediatrics', status: 'Completed' },
    { id: 'APT-504', patient: 'Sneha Reddy', doctor: 'Dr. Vikram Singh', time: '3:30 PM', type: 'ENT', status: 'Confirmed' }
  ];

  const doctors = [
    { id: 1, name: 'Dr. Priya Sharma', specialty: 'Cardiologist', patients: 23, rating: 4.9, status: 'Available', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 2, name: 'Dr. Rajesh Kumar', specialty: 'Orthopedic', patients: 18, rating: 4.8, status: 'Busy', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 3, name: 'Dr. Anita Desai', specialty: 'Pediatrician', patients: 31, rating: 4.9, status: 'Available', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { id: 4, name: 'Dr. Vikram Singh', specialty: 'ENT Specialist', patients: 15, rating: 4.7, status: 'On Leave', image: 'https://randomuser.me/api/portraits/men/46.jpg' }
  ];

  const patients = [
    { id: 1, name: 'Amit Sharma', age: 45, lastVisit: '2024-03-15', condition: 'Hypertension', doctor: 'Dr. Priya Sharma' },
    { id: 2, name: 'Priya Patel', age: 32, lastVisit: '2024-03-14', condition: 'Back Pain', doctor: 'Dr. Rajesh Kumar' },
    { id: 3, name: 'Rahul Kumar', age: 8, lastVisit: '2024-03-13', condition: 'Fever', doctor: 'Dr. Anita Desai' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { background: '#333', color: '#fff' } }} />
      {/* Header */}
      <div className="bg-white shadow-lg sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 sm:px-8 py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              {sidebarOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
              <FaHospital className="text-lg sm:text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-blue-600">HealthCare Plus</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Medical Management</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="pl-12 pr-6 py-3 bg-gray-100 rounded-xl w-60 lg:w-80 focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <button className="relative p-2 sm:p-3 hover:bg-gray-100 rounded-xl">
              <FaBell className="text-lg sm:text-xl" />
              <span className="absolute top-1 right-1 sm:top-2 sm:right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button onClick={handleLogout} className="flex items-center gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 text-sm sm:text-base">
              <FaSignOutAlt /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex relative">
        {/* Mobile Overlay */}
        {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />}
        
        {/* Sidebar */}
        <div className={`fixed lg:sticky top-0 lg:top-[89px] left-0 w-64 bg-white shadow-lg h-screen lg:h-[calc(100vh-89px)] z-50 lg:z-auto transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <nav className="p-4 space-y-2 mt-20 lg:mt-0">
            {[
              { id: 'overview', icon: FaChartLine, label: 'Overview' },
              { id: 'appointments', icon: FaCalendarAlt, label: 'Appointments', badge: '34' },
              { id: 'doctors', icon: FaUserMd, label: 'Doctors', badge: '12' },
              { id: 'patients', icon: FaUsers, label: 'Patients' }
            ].map(item => (
              <button 
                key={item.id} 
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} 
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold transition-all ${activeTab === item.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}>
                <div className="flex items-center gap-3">
                  <item.icon className="text-lg" />
                  <span>{item.label}</span>
                </div>
                {item.badge && <span className="px-2 py-1 bg-white/20 text-xs rounded-lg">{item.badge}</span>}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 sm:mb-4`}>
                      <stat.icon className="text-white text-lg sm:text-xl" />
                    </div>
                    <p className="text-gray-600 text-xs sm:text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">{stat.value}</p>
                    <span className="text-xs sm:text-sm text-green-600 font-semibold flex items-center gap-1">
                      <FaArrowUp /> {stat.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold">Appointments</h2>
                <button className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 text-sm sm:text-base">
                  <FaPlus /> New Appointment
                </button>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">ID</th>
                      <th className="px-6 py-4 text-left font-bold">Patient</th>
                      <th className="px-6 py-4 text-left font-bold">Doctor</th>
                      <th className="px-6 py-4 text-left font-bold">Time</th>
                      <th className="px-6 py-4 text-left font-bold">Type</th>
                      <th className="px-6 py-4 text-left font-bold">Status</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map(apt => (
                      <tr key={apt.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold">{apt.id}</td>
                        <td className="px-6 py-4">{apt.patient}</td>
                        <td className="px-6 py-4 text-gray-600">{apt.doctor}</td>
                        <td className="px-6 py-4">{apt.time}</td>
                        <td className="px-6 py-4">{apt.type}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                            apt.status === 'Waiting' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-50 rounded-lg"><FaEye className="text-blue-600" /></button>
                            <button className="p-2 hover:bg-orange-50 rounded-lg"><FaEdit className="text-orange-600" /></button>
                            <button className="p-2 hover:bg-red-50 rounded-lg"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {appointments.map(apt => (
                  <div key={apt.id} className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-lg">{apt.id}</p>
                        <p className="text-sm text-gray-600">{apt.patient}</p>
                        <p className="text-xs text-gray-500 mt-1">{apt.time}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        apt.status === 'Waiting' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-sm mb-1"><span className="font-semibold">Doctor:</span> {apt.doctor}</p>
                    <p className="text-sm mb-4"><span className="font-semibold">Type:</span> {apt.type}</p>
                    <div className="flex gap-2">
                      <button className="flex-1 p-2 bg-blue-50 rounded-lg text-blue-600 text-sm font-semibold">View</button>
                      <button className="flex-1 p-2 bg-orange-50 rounded-lg text-orange-600 text-sm font-semibold">Edit</button>
                      <button className="flex-1 p-2 bg-red-50 rounded-lg text-red-600 text-sm font-semibold">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'doctors' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold">Doctor Management</h2>
                <button className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 text-sm sm:text-base">
                  <FaPlus /> Add Doctor
                </button>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Image</th>
                      <th className="px-6 py-4 text-left font-bold">Name</th>
                      <th className="px-6 py-4 text-left font-bold">Specialty</th>
                      <th className="px-6 py-4 text-left font-bold">Patients</th>
                      <th className="px-6 py-4 text-left font-bold">Rating</th>
                      <th className="px-6 py-4 text-left font-bold">Status</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctors.map(doc => (
                      <tr key={doc.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-full object-cover" />
                        </td>
                        <td className="px-6 py-4 font-bold">{doc.name}</td>
                        <td className="px-6 py-4 text-gray-600">{doc.specialty}</td>
                        <td className="px-6 py-4">{doc.patients}</td>
                        <td className="px-6 py-4 text-yellow-600 font-bold">⭐ {doc.rating}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            doc.status === 'Available' ? 'bg-green-100 text-green-700' :
                            doc.status === 'Busy' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {doc.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-50 rounded-lg"><FaEye className="text-blue-600" /></button>
                            <button className="p-2 hover:bg-green-50 rounded-lg"><FaEdit className="text-green-600" /></button>
                            <button className="p-2 hover:bg-red-50 rounded-lg"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {doctors.map(doc => (
                  <div key={doc.id} className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="flex items-start gap-4 mb-4">
                      <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-full object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{doc.name}</h3>
                        <p className="text-sm text-gray-600">{doc.specialty}</p>
                        <p className="text-sm text-yellow-600 font-bold mt-1">⭐ {doc.rating}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        doc.status === 'Available' ? 'bg-green-100 text-green-700' :
                        doc.status === 'Busy' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                    <p className="text-sm mb-4"><span className="font-semibold">Today's Patients:</span> {doc.patients}</p>
                    <div className="flex gap-2">
                      <button className="flex-1 p-2 bg-blue-50 rounded-lg text-blue-600 text-sm font-semibold">View</button>
                      <button className="flex-1 p-2 bg-green-50 rounded-lg text-green-600 text-sm font-semibold">Edit</button>
                      <button className="flex-1 p-2 bg-red-50 rounded-lg text-red-600 text-sm font-semibold">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'patients' && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Patient Records</h2>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Name</th>
                      <th className="px-6 py-4 text-left font-bold">Age</th>
                      <th className="px-6 py-4 text-left font-bold">Last Visit</th>
                      <th className="px-6 py-4 text-left font-bold">Condition</th>
                      <th className="px-6 py-4 text-left font-bold">Doctor</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map(patient => (
                      <tr key={patient.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold">{patient.name}</td>
                        <td className="px-6 py-4">{patient.age}</td>
                        <td className="px-6 py-4 text-gray-600">{patient.lastVisit}</td>
                        <td className="px-6 py-4">{patient.condition}</td>
                        <td className="px-6 py-4 text-gray-600">{patient.doctor}</td>
                        <td className="px-6 py-4">
                          <button className="p-2 hover:bg-blue-50 rounded-lg"><FaEye className="text-blue-600" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {patients.map(patient => (
                  <div key={patient.id} className="bg-white rounded-xl p-4 shadow-lg">
                    <p className="font-bold text-lg mb-1">{patient.name}</p>
                    <p className="text-sm text-gray-600 mb-4">Age: {patient.age}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500">Last Visit</p>
                        <p className="text-sm font-semibold">{patient.lastVisit}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Condition</p>
                        <p className="text-sm font-semibold">{patient.condition}</p>
                      </div>
                    </div>
                    <p className="text-sm mb-4"><span className="font-semibold">Doctor:</span> {patient.doctor}</p>
                    <button className="w-full p-2 bg-blue-50 rounded-lg text-blue-600 text-sm font-semibold">View Details</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">© 2024 HealthCare Plus. All rights reserved.</p>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600">
              <button type="button" onClick={() => navigate('/demos/medical-clinic')} className="hover:text-blue-600 transition">Clinic Portal</button>
              <button type="button" onClick={() => toast('HealthCare Plus HIPAA Privacy Notice (Demo)', { icon: '🔒' })} className="hover:text-blue-600 transition">Privacy Policy</button>
              <button type="button" onClick={() => toast('Clinic IT desk: help@healthcareplus-demo.app', { icon: '💬' })} className="hover:text-blue-600 transition">Support</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MedicalAdminDashboard;
