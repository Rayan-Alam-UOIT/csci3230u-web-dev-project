// AI-assisted - see AI-USAGE.md #<5, 9>

import { Link } from "react-router-dom";
import { titleCase } from "../utils/pokemonUtils";
import { useEvolutionChain } from "../hooks/useEvolutionChain";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useTranslation } from "react-i18next";

function getEvolutionMethod(details) {
  const detail = details?.[0];
  if (!detail) return null;

  if (detail.minLevel) return `Level ${detail.minLevel}`;
  if (detail.item) return `Use ${titleCase(detail.item)}`;
  if (detail.minHappiness) return "High Friendship";
  if (detail.trigger === "trade") return "Trade";

  return titleCase(detail.trigger ?? "Special Condition");
}

function EvolutionCard({ evolution, isCurrent }) {
  return (
    <Link
      to={`/pokemon/${evolution.id}`}
      className={`evolution-card${isCurrent ? " is-current" : ""}`}
      aria-label={`View ${titleCase(evolution.name)} details`}
      aria-current={isCurrent ? "page" : undefined}
    >
      <img src={evolution.artwork} alt="" loading="lazy" />
      <strong>{titleCase(evolution.name)}</strong>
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

function EvolutionNode({ node, chunkSize, currentId, isRoot = false }) {
  const method = getEvolutionMethod(node.evolutionDetails);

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
        <EvolutionCard evolution={node} isCurrent={node.id === currentId} />
      </div>

      {children.length > 0 && (
        <div className="evolution-branches">
          {children.map((child) => (
            <EvolutionNode
              key={child.name}
              node={child}
              chunkSize={chunkSize}
              currentId={currentId}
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
  const { chain, status } = useEvolutionChain(speciesId);
  const isWide = useMediaQuery("(min-width: 40em)");
  const chunkSize = isWide ? Infinity : 2;
  const { t } = useTranslation();

  return (
    <li className="evolution-section" aria-labelledby="evolution-heading">
      <h2 id="evolution-heading" className="detail-type">
        EVOLUTION CHAIN
      </h2>

      {status === "loading" && <p role="status">{t("evolution.loading")}</p>}
      {status === "error" && <p role="alert">{t("evolution.error")}</p>}

      {status === "ok" && chain && (
        <div className="evolution-list">
          <EvolutionNode node={chain} chunkSize={chunkSize} currentId={speciesId} isRoot />
        </div>
      )}
    </li>
  );
}

export default EvolutionChain;