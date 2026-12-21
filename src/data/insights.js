/**
 * Static content repository. Page components consume these accessors; a future
 * CMS adapter can return the same serializable shapes asynchronously.
 * publishedAt is a display date; publishedAtISO supports ordering and metadata.
 * author.role and coverImage are nullable. Media is { src, alt, caption?,
 * width?, height?, layout?: "column"|"wide"|null }. Dimensions reserve the
 * original ratio; otherwise rendering reserves 16:9. Use approved local assets.
 * Body blocks: heading { id, level: 2|3, text }, paragraphs { paragraphs: [] },
 * bullets { items: [] }, quote { text, citation? }, image { image }.
 * Any text block can also carry an optional image, rendered after its text.
 *
 * Seed text, corporate byline and publication date inspected directly on the
 * public LinkedIn article. The cover was supplied by the user. No personal
 * author role, inline imagery or captions have been inferred.
 * Reading time is estimated at 200 words/minute. The source's combined
 * interoperability/governance list item is split without changing its wording.
 */
const entries = [
  {
    "slug": "regional-development-africa-tech",
    "title": "Regional Development and Africa-Tech.",
    "category": "Insight",
    "summary": "How government enterprise architecture connects institutions, systems and people—and what South Sudan’s digital government journey means for regional development.",
    "publishedAt": "October 28, 2026",
    "publishedAtISO": "2026-10-28",
    "readingTime": "6 min read",
    "author": {
      "name": "Info Gain Consulting Africa",
      "role": null
    },
    "coverImage": {
      "src": "/Images/insights/regional-development-africa-tech.png",
      "alt": "Map of Africa with digital network lines and the title Regional Development and Africa-Tech.",
      "width": 1114,
      "height": 627,
      "caption": null
    },
    "sourceUrl": "https://www.linkedin.com/pulse/regional-development-africa-tech-info-gain-consulting-africa-1grhf/",
    "relatedSolutionSlug": "ictinfrastructure",
    "relatedSolutionContext": "The article places technology infrastructure within a wider government architecture covering services, data and governance. Explore IGC’s infrastructure work as one part of that foundation, or talk to us about your organization’s wider needs.",
    "body": [
      {
        "type": "heading",
        "navigationLabel": "Digital foundations in South Sudan",
        "id": "building-the-digital-foundations-of-a-connected-south-sudan-what-government-enterprise-architecture-means-for-africa-s-digital-future",
        "level": 2,
        "text": "Building the Digital Foundations of a Connected South Sudan: What Government Enterprise Architecture Means for Africa’s Digital Future."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Digital transformation becomes sustainable when institutions, data, technology, policies, and people are designed to work together. Across Africa, governments are working to improve public services, strengthen institutions, expand digital access, and build economies that can participate fully in an increasingly connected world.",
          "But meaningful digital transformation is not created by technology alone. It requires a clear framework for how government institutions operate, how systems communicate, how information is protected and shared, how technology investments are coordinated, and how people are equipped to sustain change.",
          "That is why the development of a Government Enterprise Architecture matters."
        ]
      },
      {
        "type": "quote",
        "text": "Info Gain Consulting LLC , LLC (IGC) has been selected by the Republic of South Sudan’s Ministry of Information, Communication Technology and Postal Services (MICT&PS) to develop the Government of South Sudan Enterprise Architecture (GoSS-EA) and its Implementation Plan under the Eastern Africa Regional Digital Integration Project (EA-RDIP)."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Supported through an International Development Association grant, the engagement will establish a whole-of-government, standards-based framework for digital integration, interoperability, ICT governance, and modern public-service delivery.",
          "This is an important milestone for South Sudan and a timely example of how Africa-tech can support regional development when technology is connected to institutional priorities, public value, and long-term national capacity."
        ]
      },
      {
        "type": "heading",
        "id": "why-government-enterprise-architecture-matters",
        "level": 2,
        "text": "Why government enterprise architecture matters."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Government institutions often develop systems at different times, for different needs, and with different standards. Over time, this can create disconnected applications, duplicated investments, isolated data, inconsistent processes, and barriers to secure information exchange.",
          "These challenges are not solved simply by adding another platform or purchasing another software solution. They require a shared direction.",
          "A government enterprise architecture provides that direction. It creates a coordinated view of government business functions, services, applications, data, technology, security, governance, and people. It helps decision-makers understand how the different parts of government fit together and how future investments can support common national objectives.",
          "In practical terms, it helps answer essential questions: Which public services should be connected? Which systems need to exchange information? What standards should govern that exchange? How should data be protected? How can government avoid unnecessary duplication? What capabilities are needed to sustain the digital ecosystem?"
        ]
      },
      {
        "type": "quote",
        "text": "The value is not in producing a document that sits on a shelf. The value is in creating a practical framework that supports better decisions and better outcomes."
      },
      {
        "type": "heading",
        "id": "from-fragmented-systems-to-connected-government",
        "level": 2,
        "text": "From fragmented systems to connected government."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "The GoSS-EA will span infrastructure, applications, data, policies, and standards across ministries, departments, and agencies. This creates the basis for a more connected digital government—one in which institutions can coordinate more effectively, systems can communicate securely, and public services can be designed around people rather than the limitations of disconnected technology.",
          "Improved interoperability can support secure information exchange and reduce duplication. Stronger ICT governance can improve accountability and consistency. Shared platforms and services can help government use limited resources more efficiently.",
          "The broader objective is public value: more efficient government operations, improved public-service delivery, stronger transparency and accountability, better institutional coordination, and a clearer path for future digital investment."
        ]
      },
      {
        "type": "heading",
        "id": "six-foundations-for-south-sudan-s-digital-government-journey",
        "level": 2,
        "text": "Six foundations for South Sudan’s digital government journey"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "The engagement brings together six connected areas of work:"
        ]
      },
      {
        "type": "bullets",
        "items": [
          "Enterprise architecture assessment: reviewing existing digital assets, government systems, public services, ICT governance, integration maturity, and standards.",
          "Government enterprise architecture: developing a framework covering business, services, applications, data, integration, technology, security, resilience, system development, human capital, and governance.",
          "Digital government interoperability: establishing common policies, standards, and technical guidance for secure data exchange among government systems and external partners.",
          "ICT governance and compliance: designing mechanisms that support consistent adoption, conformance, accountability, and alignment of future technology investments.",
          "Emerging technology readiness: providing architectural guidance for artificial intelligence, big data, government cloud computing, and other technologies that may shape future public administration.",
          "Implementation and capacity building: creating short-, medium-, and long-term guidance, supported by stakeholder workshops, technical training, validation sessions, and mentorship."
        ]
      },
      {
        "type": "heading",
        "id": "why-this-matters-for-regional-development",
        "level": 2,
        "text": "Why this matters for regional development."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Digital government is increasingly part of the development conversation because the quality of public institutions affects nearly every other development outcome. When government systems are better coordinated, institutions can make more informed decisions, services can become more accessible, information can move more securely, and public resources can be used more effectively.",
          "For Eastern Africa, digital integration also creates a wider opportunity. Common standards, stronger interoperability, and more mature digital ecosystems can support cooperation among institutions and partners where appropriate. They can strengthen the foundations for regional development programs, knowledge exchange, shared innovation, and more efficient public services.",
          "The progress of one country’s digital government does not happen in isolation. It contributes to a broader regional technology environment in which governments, development partners, businesses, universities, and citizens can participate more effectively.",
          "This is Africa-tech at its best: not technology for its own sake, but technology connected to stronger institutions, inclusive opportunity, and practical development outcomes."
        ]
      },
      {
        "type": "heading",
        "id": "transformation-must-be-designed-with-people",
        "level": 2,
        "text": "Transformation must be designed with people."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Sustainable digital transformation depends on institutional ownership and local capability, not only on external technical advice.",
          "IGC will engage ministries and agencies to assess current capabilities, establish a national ICT-governance baseline, identify gaps, develop the target architecture, and validate the resulting frameworks through whole-of-government workshops and technical engagement.",
          "This participation matters because every institution brings different responsibilities, systems, risks, users, and service-delivery realities. Stakeholder engagement helps ensure that the architecture is practical, understood, and connected to the way government actually works."
        ]
      },
      {
        "type": "heading",
        "id": "from-blueprint-to-lasting-public-value",
        "level": 2,
        "text": "From blueprint to lasting public value."
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "The Government of South Sudan Enterprise Architecture should be understood as a foundation for continued digital transformation—not as a one-time technology exercise.",
          "Its success will ultimately be measured by what it enables: institutions that coordinate more effectively; systems that exchange information securely; technology investments aligned with national priorities; public services that are more efficient and accessible; policies that strengthen trust; and government teams equipped to sustain progress.",
          "South Sudan’s digital future will not be built through disconnected projects. It will be built through shared direction, interoperable systems, capable institutions, and a clear understanding of how technology can serve national development.",
          "A connected government does not begin with technology alone. It begins with a shared architecture, a common vision, and the institutional capacity to turn both into lasting public value.",
          "By helping establish the architecture for digital integration, interoperability, ICT governance, and modern public services, South Sudan is laying important groundwork for a more connected and future-ready government.",
          "For Africa’s digital transformation story, that is a lesson worth highlighting: sustainable progress begins when technology is designed not merely to operate, but to connect institutions, strengthen trust, and improve people’s lives.",
          "What should be the highest priority when building a national digital-government architecture: interoperability, governance, cybersecurity, public-service design, institutional capacity, or emerging-technology readiness?",
          "#DigitalTransformation #DigitalGovernment #AfricaTech"
        ]
      }
    ]
  }
];

export function getInsights() {
  return [...entries].sort((a,b) => b.publishedAtISO.localeCompare(a.publishedAtISO));
}

export function getInsightBySlug(slug) {
  return entries.find(entry => entry.slug === slug) || null;
}

export function getInsightPreviews() {
  return getInsights().map(({ body, ...preview }) => preview);
}

