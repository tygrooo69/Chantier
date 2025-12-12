import React, { useState } from 'react';
import { ReceptionData } from '../types';
import { ClipboardCheck } from 'lucide-react';

interface Props {
  onSubmit: (data: ReceptionData) => void;
  onCancel: () => void;
}

const ReceptionForm: React.FC<Props> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ReceptionData>({
    zone: '',
    date: new Date().toISOString().split('T')[0],
    supportType: 'BETON',
    etatSurface: 'CONFORME',
    planeite: 'CONFORME',
    humidite: 'SEC',
    observations: ''
  });

  const handleChange = (field: keyof ReceptionData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <ClipboardCheck size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Réception de Supports</h2>
        </div>

        <div className="space-y-4">
          {/* Zone et Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Zone / Façade</label>
              <input
                type="text"
                value={formData.zone}
                onChange={(e) => handleChange('zone', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Ex: Façade Nord, Niveau 1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date du contrôle</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Type de Support */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type de Support</label>
            <select
              value={formData.supportType}
              onChange={(e) => handleChange('supportType', e.target.value as any)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="BETON">Béton banché</option>
              <option value="MACONNERIE">Maçonnerie (Parpaing/Brique)</option>
              <option value="METAL">Ossature Métallique</option>
              <option value="BOIS">Ossature Bois</option>
            </select>
          </div>

          {/* Contrôles Techniques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">État de Surface</label>
              <select
                value={formData.etatSurface}
                onChange={(e) => handleChange('etatSurface', e.target.value as any)}
                className={`w-full p-3 border rounded-lg font-medium ${
                  formData.etatSurface === 'CONFORME' 
                    ? 'bg-green-50 text-green-700 border-green-200' 
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                <option value="CONFORME">Conforme</option>
                <option value="NON_CONFORME">Non Conforme</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Planéité</label>
              <select
                value={formData.planeite}
                onChange={(e) => handleChange('planeite', e.target.value as any)}
                className={`w-full p-3 border rounded-lg font-medium ${
                  formData.planeite === 'CONFORME' 
                    ? 'bg-green-50 text-green-700 border-green-200' 
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                <option value="CONFORME">Conforme</option>
                <option value="NON_CONFORME">Non Conforme</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Humidité</label>
              <select
                value={formData.humidite}
                onChange={(e) => handleChange('humidite', e.target.value as any)}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white"
              >
                <option value="SEC">Sec</option>
                <option value="HUMIDE">Humide / Suintant</option>
              </select>
            </div>
          </div>

          {/* Observations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Observations / Réserves</label>
            <textarea
              rows={4}
              value={formData.observations}
              onChange={(e) => handleChange('observations', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Détails supplémentaires..."
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onCancel}
          className="w-full py-3 px-4 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
        >
          Annuler
        </button>
        <button
          onClick={() => onSubmit(formData)}
          className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition"
        >
          Valider le contrôle
        </button>
      </div>
    </div>
  );
};

export default ReceptionForm;