import React, { useState } from 'react';
import { Reserve } from '../types';
import { AlertTriangle, Plus, Check, MapPin, Camera, Trash2 } from 'lucide-react';

interface Props {
  reserves: Reserve[];
  setReserves: React.Dispatch<React.SetStateAction<Reserve[]>>;
  onSubmit: (data: Reserve[]) => void;
  onCancel: () => void;
}

const ReserveList: React.FC<Props> = ({ reserves, setReserves, onSubmit, onCancel }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newReserve, setNewReserve] = useState<Partial<Reserve>>({});

  const handleAddReserve = () => {
    if (!newReserve.description || !newReserve.location) return;
    
    const reserve: Reserve = {
      id: Math.random().toString(36).substr(2, 9),
      description: newReserve.description,
      location: newReserve.location,
      status: 'OUVERTE',
      date: new Date().toISOString(),
      // Mock photo for demo
      photoUrl: newReserve.photoUrl
    };
    
    setReserves(prev => [...prev, reserve]);
    setNewReserve({});
    setIsAdding(false);
  };

  const toggleStatus = (id: string) => {
    setReserves(prev => prev.map(r => 
      r.id === id ? { ...r, status: r.status === 'OUVERTE' ? 'LEVEE' : 'OUVERTE' } : r
    ));
  };

  const removeReserve = (id: string) => {
    setReserves(prev => prev.filter(r => r.id !== id));
  };

  // Mock file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
       // Ideally we would upload to blob storage or convert to base64
       // Here we just simulate a success state for UI
       setNewReserve(prev => ({ ...prev, photoUrl: "uploaded" }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <AlertTriangle size={24} />
            </div>
            <div>
               <h2 className="text-xl font-bold text-gray-800">Gestion des Réserves</h2>
               <p className="text-sm text-gray-500">{reserves.filter(r => r.status === 'OUVERTE').length} ouvertes</p>
            </div>
          </div>
          <button 
             onClick={() => setIsAdding(!isAdding)}
             className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800"
          >
            <Plus size={16} /> Nouvelle
          </button>
        </div>

        {/* Add Form */}
        {isAdding && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 animate-in fade-in slide-in-from-top-2">
            <h3 className="text-sm font-bold text-gray-800 mb-3">Nouvelle Réserve</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Localisation (ex: Façade Ouest, Trumeau 2)"
                className="w-full p-2 border rounded text-sm"
                value={newReserve.location || ''}
                onChange={e => setNewReserve(prev => ({...prev, location: e.target.value}))}
              />
              <textarea
                placeholder="Description du défaut..."
                className="w-full p-2 border rounded text-sm"
                rows={2}
                value={newReserve.description || ''}
                onChange={e => setNewReserve(prev => ({...prev, description: e.target.value}))}
              />
              <div className="flex gap-2">
                <label className="flex-1 flex items-center justify-center gap-2 p-2 border border-dashed border-gray-400 rounded text-gray-500 text-sm cursor-pointer hover:bg-white transition">
                  <Camera size={16} />
                  {newReserve.photoUrl ? 'Photo ajoutée' : 'Ajouter photo'}
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
                <button 
                  onClick={handleAddReserve}
                  disabled={!newReserve.description || !newReserve.location}
                  className="flex-1 bg-red-600 text-white rounded text-sm font-medium disabled:opacity-50 hover:bg-red-700"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        )}

        {/* List */}
        <div className="space-y-3">
          {reserves.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              Aucune réserve enregistrée.
            </div>
          ) : (
            reserves.map(reserve => (
              <div 
                key={reserve.id} 
                className={`p-4 rounded-lg border flex justify-between items-start transition ${
                  reserve.status === 'LEVEE' ? 'bg-gray-50 border-gray-200 opacity-75' : 'bg-white border-red-100 shadow-sm'
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      reserve.status === 'LEVEE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {reserve.status}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <MapPin size={12} /> {reserve.location}
                    </span>
                  </div>
                  <p className="text-gray-800 text-sm">{reserve.description}</p>
                  {reserve.photoUrl && (
                     <div className="mt-2 text-xs text-blue-600 flex items-center gap-1">
                        <Camera size={12} /> Photo jointe
                     </div>
                  )}
                </div>
                
                <div className="flex flex-col gap-2 ml-4">
                  <button 
                    onClick={() => toggleStatus(reserve.id)}
                    className={`p-2 rounded-full transition ${
                       reserve.status === 'LEVEE' 
                       ? 'bg-gray-200 text-gray-500 hover:bg-gray-300' 
                       : 'bg-green-100 text-green-600 hover:bg-green-200'
                    }`}
                    title={reserve.status === 'LEVEE' ? 'Rouvrir' : 'Lever la réserve'}
                  >
                    <Check size={16} />
                  </button>
                  <button 
                    onClick={() => removeReserve(reserve.id)}
                    className="p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Global Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onCancel}
          className="w-full py-3 px-4 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
        >
          Retour
        </button>
        <button
          onClick={() => onSubmit(reserves)}
          disabled={reserves.length === 0}
          className="w-full py-3 px-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 shadow-lg shadow-red-200 transition disabled:opacity-50 disabled:shadow-none"
        >
          Générer Rapport
        </button>
      </div>
    </div>
  );
};

export default ReserveList;