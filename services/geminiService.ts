import { GoogleGenAI } from "@google/genai";
import { ReceptionData, FixationData, Reserve, FormType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSiteReport = async (
  type: FormType,
  data: ReceptionData | FixationData | Reserve[]
): Promise<string> => {
  try {
    const modelId = "gemini-2.5-flash"; // Efficient for text generation
    
    let promptContext = "";
    
    if (type === FormType.RECEPTION) {
      const d = data as ReceptionData;
      promptContext = `
        Type de rapport: Autocontrôle de Réception de Supports
        Zone: ${d.zone}
        Date: ${d.date}
        Type de support: ${d.supportType}
        État de surface: ${d.etatSurface}
        Planéité: ${d.planeite}
        Humidité: ${d.humidite}
        Observations: ${d.observations}
      `;
    } else if (type === FormType.FIXATION) {
      const d = data as FixationData;
      promptContext = `
        Type de rapport: Contrôle de Fixation d'Ouvrages Métalliques
        Élément contrôlé: ${d.element}
        Type de fixation: ${d.typeFixation}
        Couple de serrage vérifié: ${d.coupleSerrage ? 'OUI' : 'NON'}
        Verticalité vérifiée: ${d.verticalite ? 'OUI' : 'NON'}
        Aspect visuel vérifié: ${d.visuel ? 'OUI' : 'NON'}
        Observations: ${d.observations}
      `;
    } else if (type === FormType.RESERVES) {
      const d = data as Reserve[];
      const openCount = d.filter(r => r.status === 'OUVERTE').length;
      const closedCount = d.filter(r => r.status === 'LEVEE').length;
      const list = d.map(r => `- [${r.status}] ${r.location}: ${r.description}`).join('\n');
      
      promptContext = `
        Type de rapport: Suivi des Réserves (OPR/GPA)
        Nombre de réserves ouvertes: ${openCount}
        Nombre de réserves levées: ${closedCount}
        Liste détaillée:
        ${list}
      `;
    }

    const prompt = `
      Tu es un assistant administratif pour un chef de chantier. 
      Génère un email professionnel, formel et concis en français résumant les données de contrôle ci-dessous.
      L'email est destiné au Maître d'Ouvrage ou au Conducteur de Travaux Principal.
      
      Structure de l'email :
      1. Objet clair (ex: Rapport de visite - [Type] - [Date])
      2. Salutations professionnelles
      3. Résumé des points contrôlés sous forme de liste à puces (points clés uniquement).
      4. Conclusion (Validation ou demande d'intervention si non-conforme).
      5. Formule de politesse.

      Données :
      ${promptContext}
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });

    return response.text || "Erreur lors de la génération du rapport.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Impossible de générer le rapport pour le moment.");
  }
};