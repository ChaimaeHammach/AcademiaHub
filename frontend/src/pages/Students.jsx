// ============================================
//  pages/Students.jsx
// ============================================

import { useState, useEffect } from 'react';
import { useNavigate }         from 'react-router-dom';
import API                     from '../api/axios';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm]         = useState({ nom: '', email: '', password: '', age: '' });
  const [editId, setEditId]     = useState(null);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const navigate                = useNavigate();

  // Charger les étudiants
  const fetchStudents = async () => {
    try {
      const res = await API.get('/students');
      setStudents(res.data);
    } catch (err) {
      setError('Erreur chargement étudiants');
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Créer ou modifier
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await API.put(`/students/${editId}`, form);
        setSuccess('Étudiant mis à jour !');
      } else {
        await API.post('/students', form);
        setSuccess('Étudiant créé !');
      }
      setForm({ nom: '', email: '', password: '', age: '' });
      setEditId(null);
      fetchStudents();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  // Préparer la modification
  const handleEdit = (student) => {
    setEditId(student.id);
    setForm({ nom: student.nom, email: student.email, password: '', age: student.age || '' });
  };

  // Supprimer
  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet étudiant ?')) return;
    try {
      await API.delete(`/students/${id}`);
      setSuccess('Étudiant supprimé !');
      fetchStudents();
    } catch (err) {
      setError('Erreur suppression');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">AcademiaHub</h1>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-white text-indigo-600 px-4 py-1 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
        >
          Dashboard
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Étudiants</h2>

        {/* Messages */}
        {error   && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
        {success && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4 text-sm">{success}</div>}

        {/* Formulaire */}
        <div className="bg-white rounded-2xl p-6 shadow mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            {editId ? 'Modifier un étudiant' : 'Ajouter un étudiant'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Nom"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder={editId ? 'Nouveau mot de passe (optionnel)' : 'Mot de passe'}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Âge"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                {editId ? 'Mettre à jour' : 'Ajouter'}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={() => { setEditId(null); setForm({ nom: '', email: '', password: '', age: '' }); }}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-500 transition"
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Nom</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Âge</th>
                <th className="px-4 py-3 text-left">Rôle</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-400">
                    Aucun étudiant trouvé
                  </td>
                </tr>
              ) : (
                students.map((s, i) => (
                  <tr key={s.id} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3">{s.id}</td>
                    <td className="px-4 py-3 font-medium">{s.nom}</td>
                    <td className="px-4 py-3">{s.email}</td>
                    <td className="px-4 py-3">{s.age || '-'}</td>
                    <td className="px-4 py-3">
                      <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs">
                        {s.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(s)}
                        className="bg-yellow-400 text-white px-3 py-1 rounded-lg text-xs hover:bg-yellow-500 transition"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs hover:bg-red-600 transition"
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;