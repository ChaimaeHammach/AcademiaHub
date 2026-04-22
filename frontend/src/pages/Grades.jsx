import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Grades = () => {
  const [grades, setGrades]     = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses]   = useState([]);
  const [form, setForm]         = useState({ etudiant_id: '', cours_id: '', note: '' });
  const [editId, setEditId]     = useState(null);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const navigate                = useNavigate();

  const fetchAll = async () => {
    try {
      const [g, s, c] = await Promise.all([
        API.get('/grades'),
        API.get('/students'),
        API.get('/courses'),
      ]);
      setGrades(g.data);
      setStudents(s.data);
      setCourses(c.data);
    } catch (err) {
      setError('Erreur chargement donnees');
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await API.put(`/grades/${editId}`, { note: form.note });
        setSuccess('Note mise a jour !');
      } else {
        await API.post('/grades', form);
        setSuccess('Note ajoutee !');
      }
      setForm({ etudiant_id: '', cours_id: '', note: '' });
      setEditId(null);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  const handleEdit = (grade) => {
    setEditId(grade.id);
    setForm({ etudiant_id: '', cours_id: '', note: grade.note });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette note ?')) return;
    try {
      await API.delete(`/grades/${id}`);
      setSuccess('Note supprimee !');
      fetchAll();
    } catch (err) {
      setError('Erreur suppression');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-orange-500 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">AcademiaHub</h1>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-white text-orange-500 px-4 py-1 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
        >
          Dashboard
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Gestion des Notes</h2>

        {error   && <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
        {success && <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4 text-sm">{success}</div>}

        {/* Formulaire */}
        <div className="bg-white rounded-2xl p-6 shadow mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            {editId ? 'Modifier une note' : 'Ajouter une note'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {!editId && (
              <>
                <select
                  name="etudiant_id"
                  value={form.etudiant_id}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                >
                  <option value="">Choisir un etudiant</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.nom}</option>
                  ))}
                </select>

                <select
                  name="cours_id"
                  value={form.cours_id}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                >
                  <option value="">Choisir un cours</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.titre}</option>
                  ))}
                </select>
              </>
            )}

            <input
              type="number"
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Note (0-20)"
              min="0"
              max="20"
              step="0.25"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />

            <div className="md:col-span-3 flex gap-3">
              <button
                type="submit"
                className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                {editId ? 'Mettre a jour' : 'Ajouter'}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={() => { setEditId(null); setForm({ etudiant_id: '', cours_id: '', note: '' }); }}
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
            <thead className="bg-orange-500 text-white">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Etudiant</th>
                <th className="px-4 py-3 text-left">Cours</th>
                <th className="px-4 py-3 text-left">Note</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {grades.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-400">
                    Aucune note trouvee
                  </td>
                </tr>
              ) : (
                grades.map((g, i) => (
                  <tr key={g.id} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3">{g.id}</td>
                    <td className="px-4 py-3 font-medium">{g.etudiant}</td>
                    <td className="px-4 py-3">{g.cours}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        g.note >= 10
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {g.note}/20
                      </span>
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(g)}
                        className="bg-yellow-400 text-white px-3 py-1 rounded-lg text-xs hover:bg-yellow-500 transition"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(g.id)}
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

export default Grades;