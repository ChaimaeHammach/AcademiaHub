import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ titre: '', description: '', professeur: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      const res = await API.get('/courses');
      setCourses(res.data);
    } catch (err) {
      setError('Erreur chargement cours');
    }
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await API.put(`/courses/${editId}`, form);
        setSuccess('Cours mis a jour !');
      } else {
        await API.post('/courses', form);
        setSuccess('Cours cree !');
      }
      setForm({ titre: '', description: '', professeur: '' });
      setEditId(null);
      fetchCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  const handleEdit = (course) => {
    setEditId(course.id);
    setForm({ titre: course.titre, description: course.description || '', professeur: course.professeur || '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce cours ?')) return;
    try {
      await API.delete(`/courses/${id}`);
      setSuccess('Cours supprime !');
      fetchCourses();
    } catch (err) {
      setError('Erreur suppression');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-green-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">AcademiaHub</h1>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-white text-green-600 px-4 py-1 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
        >
          Dashboard
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Cours</h2>

        {error && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
        {success && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4 text-sm">{success}</div>}

        <div className="bg-white rounded-2xl p-6 shadow mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            {editId ? 'Modifier un cours' : 'Ajouter un cours'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="titre"
              value={form.titre}
              onChange={handleChange}
              placeholder="Titre du cours"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              type="text"
              name="professeur"
              value={form.professeur}
              onChange={handleChange}
              placeholder="Professeur"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              rows="2"
              className="md:col-span-2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                {editId ? 'Mettre a jour' : 'Ajouter'}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={() => { setEditId(null); setForm({ titre: '', description: '', professeur: '' }); }}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-500 transition"
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Titre</th>
                <th className="px-4 py-3 text-left">Professeur</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-400">
                    Aucun cours trouve
                  </td>
                </tr>
              ) : (
                courses.map((c, i) => (
                  <tr key={c.id} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3">{c.id}</td>
                    <td className="px-4 py-3 font-medium">{c.titre}</td>
                    <td className="px-4 py-3">{c.professeur || '-'}</td>
                    <td className="px-4 py-3 text-gray-500">{c.description || '-'}</td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(c)}
                        className="bg-yellow-400 text-white px-3 py-1 rounded-lg text-xs hover:bg-yellow-500 transition"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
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

export default Courses;