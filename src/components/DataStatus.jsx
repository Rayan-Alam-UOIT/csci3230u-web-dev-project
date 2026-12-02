import { useTranslation } from "react-i18next";

function DataStatus({ status, onRetry, loadingText }) {
    const { t } = useTranslation();
    if (status === "loading") {
        return (
        <section className="empty-state-area" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>{loadingText ?? t("dataStatus.loading")}</p>
        </section>
        );
    }
    
    if (status === "error") {
        return (
        <section className="empty-state-area" role="alert">
            <p>{t("dataStatus.error")}</p>
            <button type="button" onClick={onRetry}>{t("dataStatus.retry")}</button>
        </section>
        );
    }
    
    return null;
}

export default DataStatus;