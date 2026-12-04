import { useMemo, useState } from "react";
import { getWhatsAppUrl } from "@data/site";
import { FEATURE_OPTIONS, PROJECT_TYPES } from "./data";

const DEFAULT_TYPE_ID = "saas";
const DEFAULT_FEATURE_IDS = ["auth_rbac", "crm_integration"];

/** Pure estimate: base weeks of the type plus each selected feature, rounded to 0.1. */
export const estimateWeeks = (baseWeeks: number, featureIds: string[]) => {
    const featureWeeks = featureIds.reduce(
        (total, id) => total + (FEATURE_OPTIONS.find((feature) => feature.id === id)?.addedWeeks ?? 0),
        0
    );
    return Math.max(1, Math.round((baseWeeks + featureWeeks) * 10) / 10);
};

export const useProjectEstimate = () => {
    const [selectedTypeId, setSelectedTypeId] = useState(DEFAULT_TYPE_ID);
    const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>(DEFAULT_FEATURE_IDS);

    const activeType = PROJECT_TYPES.find((type) => type.id === selectedTypeId) ?? PROJECT_TYPES[0];
    const totalWeeks = estimateWeeks(activeType.baseWeeks, selectedFeatureIds);

    const toggleFeature = (featureId: string) =>
        setSelectedFeatureIds((previous) =>
            previous.includes(featureId)
                ? previous.filter((id) => id !== featureId)
                : [...previous, featureId]
        );

    const whatsAppUrl = useMemo(() => {
        const featureNames = FEATURE_OPTIONS.filter((feature) => selectedFeatureIds.includes(feature.id))
            .map((feature) => feature.label)
            .join(", ");

        return getWhatsAppUrl(
            [
                "Hola Mauro! Usé la calculadora de la web para estimar un proyecto:",
                `- Tipo: ${activeType.title}`,
                `- Módulos requeridos: ${featureNames || "Configuración base"}`,
                `- Tiempo aproximado calculado: ~${totalWeeks} semanas.`,
                "¿Podemos coordinar para revisar la propuesta?",
            ].join("\n")
        );
    }, [activeType, selectedFeatureIds, totalWeeks]);

    return {
        activeType,
        selectedTypeId,
        setSelectedTypeId,
        selectedFeatureIds,
        toggleFeature,
        totalWeeks,
        whatsAppUrl,
    };
};
