// ============================================
//  pages/Dashboard.jsx
// ============================================

import { useNavigate } from 'react-router-dom';
import { useAuth }     from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cards = [
    { titre: 'Étudiants',  description: 'Gérer les étudiants',  couleur: 'bg-indigo-500', route: '/students' },
    { titre: 'Cours',      description: 'Gérer les cours',      couleur: 'bg-green-500',  route: '/courses'  },
    { titre: 'Notes',      description: 'Gérer les notes',      couleur: 'bg-orange-500', route: '/grades'   },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">AcademiaHub</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm">Bonjour, {user?.nom} 👋</span>
          <button
            onClick={handleLogout}
            className="bg-white text-indigo-600 px-4 py-1 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
          >
            Déconnexion
          </button>
        </div>
      </nav>

      {/* Contenu */}
      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Titre */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Tableau de bord</h2>
          <p className="text-gray-500 mt-1">Bienvenue sur AcademiaHub — plateforme de gestion académique</p>
        </div>

        {/* Cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.titre}
              onClick={() => navigate(card.route)}
              className={`${card.couleur} text-white rounded-2xl p-6 cursor-pointer hover:opacity-90 transition shadow-md`}
            >
              <h3 className="text-xl font-bold mb-2">{card.titre}</h3>
              <p className="text-sm opacity-90">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Info utilisateur */}
        <div className="mt-10 bg-white rounded-2xl p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Votre profil</h3>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div><span className="font-medium">Nom :</span> {user?.nom}</div>
            <div><span className="font-medium">Email :</span> {user?.email}</div>
            <div><span className="font-medium">Rôle :</span> {user?.role}</div>
            <div><span className="font-medium">ID :</span> {user?.id}</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;