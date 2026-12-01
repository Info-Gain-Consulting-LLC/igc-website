export function buildRoleSections(content) {
  const sections = [];
  for (const block of content) {
    if (block.type === "heading") {
      sections.push({ title: block.content, id: `role-${block.content.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`, blocks: [] });
    } else {
      if (!sections.length) sections.push({ title: "Role details", id: "role-details", blocks: [] });
      sections.at(-1).blocks.push(block);
    }
  }
  return sections;
}

function displayHtml(value) {
  // Content is maintained in the local jobs catalogue, as on the original page.
  let html = value.trim().replace(/^•\s*/, "");
  if (/^<strong>[^<]*<\/strong>$/.test(html)) html = html.replace(/^<strong>|<\/strong>$/g, "");
  if (!html.includes("mailto:hiring@infogainconsulting.com")) html = html.replaceAll("hiring@infogainconsulting.com", '<a href="mailto:hiring@infogainconsulting.com">hiring@infogainconsulting.com</a>');
  return html;
}

function RoleBlock({ block }) {
  if (block.type === "list") return <ul>{block.items.map((item,index) => <li key={index} dangerouslySetInnerHTML={{ __html: displayHtml(item) }} />)}</ul>;
  if (block.type !== "paragraph") return null;
  const lines = block.content.split(/<br\s*\/?>/i).filter(line => line.trim());
  if (lines.length > 1) return <ul className="role-description-list">{lines.map((line,index) => <li key={index} dangerouslySetInnerHTML={{ __html: displayHtml(line) }} />)}</ul>;
  return <p dangerouslySetInnerHTML={{ __html: displayHtml(block.content) }} />;
}

export default function RoleContent({ sections, archived }) {
  return <div className="role-description">{archived && <p className="role-original-note">Original role description</p>}{sections.map(section => <section key={section.id} id={section.id} tabIndex={-1} aria-labelledby={`${section.id}-title`}><h2 id={`${section.id}-title`}>{section.title}</h2>{section.id === "role-how-to-apply" && archived && <p className="role-application-context">These instructions belong to the original listing. Its published application deadline has passed.</p>}{section.blocks.map((block,index) => <RoleBlock key={index} block={block} />)}</section>)}</div>;
}
