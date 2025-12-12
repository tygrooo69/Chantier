import React, { useState } from 'react';
import { FormType, ReceptionData, FixationData, Reserve, ReportState } from './types';
import ReceptionForm from './components/ReceptionForm';
import FixationForm from './components/FixationForm';
import ReserveList from './components/ReserveList';
import { generateSiteReport } from './services/geminiService';
import { ClipboardList, Anchor, AlertOctagon, ChevronLeft, Send, Sparkles, Loader2, HardHat } from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState<FormType>(FormType.HOME);
  const [reserves, setReserves] = useState<Reserve[]>([]);
  const [reportState, setReportState] = useState<ReportState>({
    generatedText: null,
    isLoading: false,
    error: null
  });

  const handleGenerateReport = async (type: FormType, data: any) => {
    setReportState({ isLoading: true, generatedText: null, error: null });
    try {
      const text = await generateSiteReport(type, data);
      setReportState({ isLoading: false, generatedText: text, error: null });
    } catch (err) {
      setReportState({ isLoading: false, generatedText: null, error: (err as Error).message });
    }
  };

  const resetView = () => {
    setCurrentView(FormType.HOME);
    setReportState({ generatedText: null, isLoading: false, error: null });
  };

  // Render Logic
  const renderContent = () => {
    if (reportState.isLoading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] animate-in fade-in">
          <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
          <h2 className="text-xl font-semibold text-gray-800">Analyse IA en cours...</h2>
          <p className="text-gray-500 mt-2">Génération du rapport et formatage des données.</p>
        </div>
      );
    }

    if (reportState.generatedText) {
      return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden animate-in zoom-in-95">
          <div className="bg-green-600 px-6 py-4 flex items-center justify-between text-white">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <Sparkles size={20} /> Rapport Généré
            </h2>
            <button 
              onClick={resetView} 
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-sm transition"
            >
              Fermer
            </button>
          </div>
          <div className="p-6">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 font-mono text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {reportState.generatedText}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
               <button 
                  onClick={() => window.open(`mailto:?subject=Rapport Chantier&body=${encodeURIComponent(reportState.generatedText || '')}`)}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition"
               >
                 <Send size={18} /> Ouvrir dans Mail
               </button>
               <button 
                  onClick={() => {
                    navigator.clipboard.writeText(reportState.generatedText || '');
                    alert('Copié !');
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-50 transition"
               >
                 Copier le texte
               </button>
            </div>
          </div>
        </div>
      );
    }

    if (reportState.error) {
       return (
          <div className="bg-red-50 p-6 rounded-xl border border-red-200 text-center">
             <AlertOctagon className="mx-auto text-red-500 mb-3" size={48} />
             <h3 className="text-red-800 font-bold text-lg mb-2">Erreur</h3>
             <p className="text-red-600 mb-4">{reportState.error}</p>
             <button onClick={resetView} className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50">
                Retour
             </button>
          </div>
       );
    }

    switch (currentView) {
      case FormType.RECEPTION:
        return (
          <ReceptionForm
            onSubmit={(data) => handleGenerateReport(FormType.RECEPTION, data)}
            onCancel={() => setCurrentView(FormType.HOME)}
          />
        );
      case FormType.FIXATION:
        return (
          <FixationForm
            onSubmit={(data) => handleGenerateReport(FormType.FIXATION, data)}
            onCancel={() => setCurrentView(FormType.HOME)}
          />
        );
      case FormType.RESERVES:
        return (
          <ReserveList
            reserves={reserves}
            setReserves={setReserves}
            onSubmit={(data) => handleGenerateReport(FormType.RESERVES, data)}
            onCancel={() => setCurrentView(FormType.HOME)}
          />
        );
      case FormType.HOME:
      default:
        return (
          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={() => setCurrentView(FormType.RECEPTION)}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md hover:border-blue-300 transition group text-left"
            >
              <div className="p-4 bg-blue-50 rounded-full text-blue-600 group-hover:bg-blue-100 transition">
                <ClipboardList size={32} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Autocontrôle Réception</h3>
                <p className="text-gray-500 text-sm">Supports, Planéité, Humidité</p>
              </div>
            </button>

            <button
              onClick={() => setCurrentView(FormType.FIXATION)}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md hover:border-orange-300 transition group text-left"
            >
              <div className="p-4 bg-orange-50 rounded-full text-orange-600 group-hover:bg-orange-100 transition">
                <Anchor size={32} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Contrôle Fixation</h3>
                <p className="text-gray-500 text-sm">Ouvrages métalliques, Couples</p>
              </div>
            </button>

            <button
              onClick={() => setCurrentView(FormType.RESERVES)}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md hover:border-red-300 transition group text-left"
            >
              <div className="p-4 bg-red-50 rounded-full text-red-600 group-hover:bg-red-100 transition">
                <AlertOctagon size={32} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Gestion des Réserves</h3>
                <p className="text-gray-500 text-sm">Suivi, Photos, Levées</p>
              </div>
            </button>
            
            <div className="mt-8 p-4 bg-gray-100 rounded-lg text-sm text-gray-500 text-center">
               <p>Connecté en tant que Technicien #4291</p>
               <p className="mt-1 text-xs">Version 1.2.0 • Synchronisé</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-yellow-400 p-1.5 rounded text-slate-900">
               <HardHat size={20} />
             </div>
             <h1 className="text-lg font-bold tracking-tight">ChantierPro</h1>
          </div>
          {currentView !== FormType.HOME && (
            <button 
               onClick={resetView}
               className="text-gray-300 hover:text-white transition"
            >
               <ChevronLeft size={24} />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto p-4 mt-2">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;