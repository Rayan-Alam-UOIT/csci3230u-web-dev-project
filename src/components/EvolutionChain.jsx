// AI-assisted - see AI-USAGE.md #<5, 9, 30, 31>

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getLocalised, prettifySlug } from "../utils/localisation";
import { useEvolutionChain } from "../hooks/useEvolutionChain";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useResourceLabel } from "../hooks/useResourceNames";

function getEvolutionMethod(details, t, itemLabel) {
  const detail = details?.[0];
  if (!detail) return null;

  if (detail.minLevel != null) return t("detail.evolutionMethods.level", { level: detail.minLevel });
  if (detail.item) return t("detail.evolutionMethods.item", { item: itemLabel(detail.item) });
  if (detail.minHappiness != null) return t("detail.evolutionMethods.friendship");
  if (detail.trigger === "trade") return t("detail.evolutionMethods.trade");

  const trigger = detail.trigger === "other"
    ? "special-condition"
    : detail.trigger ?? "special-condition";
  return t(`detail.evolutionTriggers.${trigger}`, {
    defaultValue: prettifySlug(trigger),
  });
}

function EvolutionCard({ evolution, isCurrent, name, t }) {
  return (
    <Link
      to={`/pokemon/${evolution.id}`}
      className={`evolution-card${isCurrent ? " is-current" : ""}`}
      aria-label={t("detail.viewDetails", { name })}
      aria-current={isCurrent ? "page" : undefined}
    >
      <img src={evolution.artwork} alt="" loading="lazy" />
      <strong>{name}</strong>
      <small>#{String(evolution.id).padStart(3, "0")}</small>
    </Link>
  );
}

function chunk(items, size) {
  const groups = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

function EvolutionNode({ node, chunkSize, currentId, isRoot = false, t, lang, itemLabel }) {
  const method = getEvolutionMethod(node.evolutionDetails, t, itemLabel);
  const name = getLocalised(node.names, lang) ?? prettifySlug(node.name);

  const groups = node.evolvesTo.length === 0 ? [[]] : chunk(node.evolvesTo, chunkSize);

  const nodes = groups.map((children, index) => (
    <div className="evolution-node" key={index}>
      <div className="evolution-step">
        {!isRoot && (
          <div className="evolution-method">
            <span aria-hidden="true">→</span>
            <small>{method}</small>
          </div>
        )}
        <EvolutionCard evolution={node} isCurrent={node.id === currentId} name={name} t={t} />
      </div>

      {children.length > 0 && (
        <div className="evolution-branches">
          {children.map((child) => (
            <EvolutionNode
              key={child.name}
              node={child}
              chunkSize={chunkSize}
              currentId={currentId}
              t={t}
              lang={lang}
              itemLabel={itemLabel}
            />
          ))}
        </div>
      )}
    </div>
  ));

  if (nodes.length === 1) return nodes[0];

  return <div className="evolution-variants">{nodes}</div>;
}

function EvolutionChain({ speciesId }) {
  const { t, i18n } = useTranslation();
  const itemLabel = useResourceLabel("item");
  const { chain, status } = useEvolutionChain(speciesId);
  const isWide = useMediaQuery("(min-width: 40em)");
  const chunkSize = isWide ? Infinity : 2;

  return (
    <li className="evolution-section" aria-labelledby="evolution-heading">
      <h2 id="evolution-heading" className="detail-type">
        {t("detail.evolutionChain")}
      </h2>

      {status === "loading" && <p role="status">{t("detail.loadingEvolutions")}</p>}
      {status === "error" && <p role="alert">{t("detail.evolutionError")}</p>}

      {status === "ok" && chain && (
        <div className="evolution-list">
          <EvolutionNode
            node={chain}
            chunkSize={chunkSize}
            currentId={speciesId}
            isRoot
            t={t}
            lang={i18n.resolvedLanguage}
            itemLabel={itemLabel}
          />
        </div>
      )}
    </li>
  );
}

export default EvolutionChain;