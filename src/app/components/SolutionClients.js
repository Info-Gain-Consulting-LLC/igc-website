import Image from "next/image";
import "./solution-clients.css";

export default function SolutionClients({ id, title, organizations }) {
  return (
    <section className="solution-clients home-container" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className={`solution-client-list${organizations.length === 4 ? " solution-client-list-legal" : ""}`}>
        {organizations.map(organization => (
          <li key={organization.name} className={organization.dark ? "solution-client-dark" : undefined}>
            <div className="solution-client-logo">
              {organization.src ? (
                <Image
                  src={organization.src}
                  alt=""
                  width={168}
                  height={76}
                  sizes={organization.compact ? "76px" : "168px"}
                  className={organization.compact ? "solution-client-compact" : undefined}
                />
              ) : (
                <span className="solution-client-wordmark">{organization.name}</span>
              )}
            </div>
            {organization.src && <p>{organization.name}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
