// AI-assisted - see AI-USAGE.md #28

import { useTranslation } from "react-i18next";
import { getLocalised, prettifySlug } from "../utils/localisation";

export function useLocalisedName(resource) {
    const { i18n } = useTranslation();
    if (!resource) return "";
    return getLocalised(resource.names, i18n.resolvedLanguage) ?? prettifySlug(resource.name);
}