import React, { useState } from 'react';
import { FixationData } from '../types';
import { Anchor, CheckCircle2 } from 'lucide-react';

interface Props {
  onSubmit: (data: FixationData) => void;
  onCancel: () => void;
}

const FixationForm: React.FC<Props> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<FixationData>({
    element: '',
    typeFixation: 'MECANIQUE',
    coupleSerrage: false,
    verticalite: false,
    visuel: false,
    observations: ''
  });

  const toggleCheck = (field: keyof Pick<FixationData, 'coupleSerrage' | 'verticalite' | 'visuel'>) => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
            <Anchor size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Contrôle de Fixation</h2>
        </div>

        <div className="space-y-6">
          {/* Element */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ouvrage Métallique</label>
            <input
              type="text"
              value={formData.element}
              onChange={(e) => setFormData(prev => ({ ...prev, element: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Ex: Grille Ventilation R+1, Garde-corps Est"
            />
          </div>

          {/* Type Fixation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type de Cheville / Fixation</label>
            <select
              value={formData.typeFixation}
              onChange={(e) => setFormData(prev => ({ ...prev, typeFixation: e.target.value as any }))}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-orange-500"
            >
              <option value="MECANIQUE">Cheville Mécanique (Expansion)</option>
              <option value="CHIMIQUE">Scellement Chimique</option>
              <option value="SOUDURE">Soudure sur insert</option>
              <option value="VIS_BETON">Vis Béton</option>
            </select>
          </div>

          {/* Checklist Points */}
          <div className="space-y-3">
             <label className="block text-sm font-medium text-gray-700">Points de Contrôle</label>
             
             <div 
                onClick={() => toggleCheck('coupleSerrage')}
                className={`flex items-center p-4 rounded-lg border cursor-pointer transition ${
                  formData.coupleSerrage ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
             >
                <div className={`mr-4 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                   formData.coupleSerrage ? 'bg-green-500 border-green-500' : 'border-gray-400'
                }`}>
                   {formData.coupleSerrage && <CheckCircle2 size={16} className="text-white" />}
                </div>
                <span className={`font-medium ${formData.coupleSerrage ? 'text-green-800' : 'text-gray-600'}`}>
                  Serrage au couple (Clé dyn.)
                </span>
             </div>

             <div 
                onClick={() => toggleCheck('verticalite')}
                className={`flex items-center p-4 rounded-lg border cursor-pointer transition ${
                  formData.verticalite ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
             >
                <div className={`mr-4 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                   formData.verticalite ? 'bg-green-500 border-green-500' : 'border-gray-400'
                }`}>
                   {formData.verticalite && <CheckCircle2 size={16} className="text-white" />}
                </div>
                <span className={`font-medium ${formData.verticalite ? 'text-green-800' : 'text-gray-600'}`}>
                  Aplomb / Verticalité
                </span>
             </div>

             <div 
                onClick={() => toggleCheck('visuel')}
                className={`flex items-center p-4 rounded-lg border cursor-pointer transition ${
                  formData.visuel ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
             >
                <div className={`mr-4 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                   formData.visuel ? 'bg-green-500 border-green-500' : 'border-gray-400'
                }`}>
                   {formData.visuel && <CheckCircle2 size={16} className="text-white" />}
                </div>
                <span className={`font-medium ${formData.visuel ? 'text-green-800' : 'text-gray-600'}`}>
                  Aspect Visuel (Rayures, chocs)
                </span>
             </div>
          </div>

          {/* Observations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Commentaires</label>
            <textarea
              rows={3}
              value={formData.observations}
              onChange={(e) => setFormData(prev => ({ ...prev, observations: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Ex: Couple appliqué 40Nm..."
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
          className="w-full py-3 px-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 shadow-lg shadow-orange-200 transition"
        >
          Valider Fixation
        </button>
      </div>
    </div>
  );
};

export default FixationForm;