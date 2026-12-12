/* =====================================================================
 *  CV — DONNÉES (texte uniquement, bilingue FR / EN)
 *  ---------------------------------------------------------------------
 *  Tout le contenu du CV est ici. La mise en forme est dans css/,
 *  le rendu dans js/render.js. Modifie ce fichier sans toucher au reste.
 *
 *  Textes traduits : { fr: "…", en: "…" }. Une chaîne simple est
 *  utilisée telle quelle dans les deux langues (noms de technos…).
 *  Si "en" manque, le français est affiché.
 *
 *  Système de tags : chaque puce / projet / compétence porte des tags.
 *  Chaque profil (en bas du fichier) liste les tags qu'il met en avant
 *  (`focus`, du plus au moins important). Une puce s'affiche si elle
 *  porte "core" OU un tag du profil, triée par pertinence.
 *  `hot` (optionnel) : tags dont les compétences passent en surbrillance
 *  (par défaut : les 3 premiers de `focus`).
 *  `maxBullets` / `maxProjects` (optionnels) : limiter le nombre de
 *  puces / projets, sur une expérience ou un profil.
 *
 *  Tags disponibles :
 *    core      toujours affiché
 *    pm        pilotage de projet, planning, prestataires
 *    lead      encadrement, revue de code, architecture
 *    dev       développement
 *    qa        tests, recette, qualité, perf
 *    devops    CI/CD, infra, déploiement, cloud
 *    data      bases de données, BI, recherche, flux, open data
 *    po        besoin métier, specs, tickets, cahier des charges
 *    agile     scrum, kanban, rituels
 *    ai        intelligence artificielle
 *    security  sécurité, audits
 *    doc       documentation, formation
 *    legacy    reprise / migration / modernisation d'existant
 *    client    relation client, accompagnement, formation d'utilisateurs
 *    health    secteur santé / pharma
 *    public    secteur public
 * ===================================================================== */

window.CV_DATA = {

  /* ------------------------------------------------------------------ */
  identity: {
    firstName: "Vincent",
    lastName: "NAGO",
    // Données privées (téléphone, date de naissance, code postal) :
    // jamais ici, ce fichier est public. Elles vont dans js/private.js
    // (ignoré par git), chargé seulement en local pour les PDF.
    showBirthDate: { fr: false, en: false },
    showAge: { fr: false, en: false },
    driving: { fr: "Permis B", en: "Driving licence" },
    city: "Fontainebleau",
    country: { fr: "", en: "France" },
    email: "v20100t@gmail.com",
    // Renseigne-les pour qu'ils apparaissent (null = masqué)
    linkedin: null,                   // ex: "https://www.linkedin.com/in/xxx"
    github: null,                     // ex: "https://github.com/xxx"
    website: null,
    photo: null,                      // ex: "assets/photo.jpg"
    availability: { fr: "Ouvert aux opportunités · 100 % télétravail", en: "Open to opportunities · 100% remote" },
    handle: "vincent@remote",         // pour le clin d'œil `$ whoami`
  },

  /* ------------------------------------------------------------------ */
  /* Chiffres clés (bandeau) — les 5 plus pertinents sont affichés      */
  facts: [
    { value: { fr: "20 ans", en: "20 yrs" }, label: { fr: "dans le web", en: "in web development" }, tags: ["core"] },
    { value: "5+", label: { fr: "ans en full remote", en: "years fully remote" }, tags: ["core"] },
    { value: "PHP 5→8.4", label: { fr: "migrations menées", en: "migrations delivered" }, tags: ["legacy", "dev", "lead", "pm"] },
    { value: "Symfony 1→7.4", label: { fr: "toutes les versions", en: "every version" }, tags: ["legacy", "dev", "lead"] },
    { value: "Power BI", label: { fr: "reporting sur vues SQL", en: "reporting on SQL views" }, tags: ["data"] },
    { value: "SQL · ES", label: { fr: "Postgres, Mongo, Elastic", en: "Postgres, Mongo, Elastic" }, tags: ["data"] },
    { value: "FR ↔ RO", label: { fr: "équipe offshore, en anglais", en: "offshore team, in English" }, tags: ["pm", "po", "agile", "client"] },
    { value: "Scrum", label: { fr: "pratiqué depuis 2013", en: "practised since 2013" }, tags: ["agile"] },
    { value: { fr: "Santé", en: "Healthcare" }, label: { fr: "CRM pharma, Tabac Info Service", en: "pharma CRM, national quitline" }, tags: ["health"] },
    { value: { fr: "Public", en: "Public sector" }, label: { fr: "DILA, SIAAP, CNFPT, TIS", en: "4 public bodies" }, tags: ["public"] },
    { value: "Playwright", label: { fr: "tests E2E automatisés", en: "automated E2E tests" }, tags: ["qa"] },
    { value: "GitLab CI", label: { fr: "déployé dans 3 structures", en: "rolled out in 3 orgs" }, tags: ["devops"] },
    { value: { fr: "Métier ↔ tech", en: "Business ↔ tech" }, label: { fr: "specs écrites avec le métier", en: "specs written with the business" }, tags: ["client", "po", "pm", "agile"] },
    { value: { fr: "3 orgas", en: "3 orgs" }, label: { fr: "conduite du changement GitLab", en: "GitLab change management" }, tags: ["client", "pm", "public"] },
    { value: { fr: "1 dev + IA", en: "1 dev + AI" }, label: { fr: "un CRM complet en quelques semaines", en: "a full CRM in a few weeks" }, tags: ["ai", "dev", "lead"] },
  ],

  /* ------------------------------------------------------------------ */
  /* Qualités perso — le côté "geek sympa et curieux"                   */
  softSkills: [
    { text: { fr: "Curieux, je teste tout (IoT, IA, JAMstack…)", en: "Curious: I try everything (IoT, AI, JAMstack…)" }, tags: ["core"] },
    { text: { fr: "Proche du métier : je le prends par la main, du besoin à la recette", en: "Close to the business: I guide them from needs to acceptance" }, tags: ["core"] },
    { text: { fr: "Autonome et organisé à distance", en: "Autonomous and well organised remotely" }, tags: ["core"] },
    { text: { fr: "Pédagogue : conduite du changement, formations Git / GitLab", en: "Good teacher: change management, Git / GitLab training" }, tags: ["lead", "doc", "devops", "po", "client", "agile"] },
    { text: { fr: "Obsédé par la qualité et les tests", en: "Obsessed with quality and testing" }, tags: ["qa", "lead", "dev", "legacy"] },
    { text: { fr: "Rigueur et goût pour les données", en: "Rigorous, loves data" }, tags: ["data"] },
  ],

  /* ------------------------------------------------------------------ */
  /* Compétences techniques, par groupe                                  */
  skills: [
    {
      id: "stack", label: { fr: "Langages & frameworks", en: "Languages & frameworks" }, icon: "</>",
      items: [
        { name: "PHP 8.4 (OO)", tags: ["dev", "lead", "legacy"] },
        { name: "Symfony 2 → 7.4 LTS", tags: ["dev", "lead", "legacy"] },
        { name: "API Platform", tags: ["dev", "lead", "data"] },
        // TODO: vérifie / précise ton niveau Python (libs utilisées : pandas ? requests ?)
        { name: "Python (scripts, data)", tags: ["data", "ai", "dev"] },
        { name: "JavaScript", tags: ["dev", "qa"] },
        { name: "Node.js", tags: ["dev", "ai"] },
        { name: "React", tags: ["dev"] },
        { name: "jQuery", tags: ["dev", "legacy"] },
        { name: "Twig · Smarty", tags: ["dev"] },
        { name: "HTML · CSS · Bootstrap", tags: ["dev"] },
        { name: "Zend 1 · Symfony 1.4", tags: ["legacy"] },
        { name: "eZ Publish 4.6 → 6", tags: ["legacy"] },
        { name: "GoHugo · JAMstack · headless CMS", tags: ["dev"] },
        { name: "ReactPHP · Socket.IO", tags: ["dev"] },
      ],
    },
    {
      id: "data", label: { fr: "Données & BI", en: "Data & BI" }, icon: "⛁",
      items: [
        { name: "SQL", tags: ["data", "dev"] },
        { name: { fr: "Vues SQL métier", en: "Business SQL views" }, tags: ["data", "po"] },
        { name: "Power BI", tags: ["data", "po", "client"] },
        { name: "MySQL", tags: ["data", "dev"] },
        { name: "PostgreSQL (cluster)", tags: ["data", "devops"] },
        { name: "MongoDB", tags: ["data"] },
        { name: "Elasticsearch", tags: ["data", "dev", "legacy"] },
        { name: "GraphQL", tags: ["data", "dev"] },
        { name: "Oracle · SQL Server", tags: ["data"] },
        { name: "Merise : MCD / MLD", tags: ["data", "po"] },
        { name: "Grafana", tags: ["data", "devops"] },
        { name: "Open data · API-first", tags: ["data", "public"] },
        { name: { fr: "XML / ONIX (flux)", en: "XML / ONIX (feeds)" }, tags: ["data"] },
      ],
    },
    {
      id: "qa", label: { fr: "Tests & qualité", en: "Testing & quality" }, icon: "✓",
      items: [
        { name: "Playwright", tags: ["qa"] },
        { name: "Puppeteer + Jest", tags: ["qa"] },
        { name: "Selenium · Katalon", tags: ["qa"] },
        { name: "Behat (BDD)", tags: ["qa", "po"] },
        { name: "PHPUnit · Atoum", tags: ["qa", "dev", "legacy"] },
        { name: { fr: "JMeter (clusterisé)", en: "JMeter (clustered)" }, tags: ["qa", "devops"] },
        { name: "Sentry", tags: ["qa", "devops"] },
        { name: { fr: "Recette MOE / MOA", en: "QA & user acceptance testing" }, tags: ["qa", "pm", "po", "client"] },
        { name: { fr: "Audits de sécurité (XSS)", en: "Security audits (XSS)" }, tags: ["qa", "security", "lead"] },
      ],
    },
    {
      id: "devops", label: { fr: "DevOps & infra", en: "DevOps & infra" }, icon: "⚙",
      items: [
        { name: "Git · GitLab · GitHub", tags: ["devops", "dev", "lead"] },
        { name: "GitLab CI/CD", tags: ["devops", "lead", "qa"] },
        { name: "Jenkins", tags: ["devops"] },
        { name: "Ansible", tags: ["devops"] },
        { name: "Capistrano", tags: ["devops"] },
        { name: "AWS (Architecting, Developing)", tags: ["devops"] },
        { name: "Linux : RedHat, CentOS, Debian, Ubuntu", tags: ["devops"] },
        { name: "Windows Server · Windows 11 · macOS", tags: [] },
        { name: "MobaXterm Pro (SSH + RDP)", tags: ["devops"] },
        { name: "SSO · OpenAM", tags: ["devops", "security"] },
        { name: "Composer · npm", tags: ["dev"] },
        { name: { fr: "SVN → Git (migrations)", en: "SVN → Git (migrations)" }, tags: ["devops", "lead", "legacy"] },
      ],
    },
    {
      id: "pm", label: { fr: "Gestion de projet", en: "Project management" }, icon: "▦",
      items: [
        { name: "Jira", tags: ["pm", "po", "agile"] },
        { name: "GitLab issues / boards", tags: ["pm", "po", "agile"] },
        { name: "Redmine · Mantis · GLPI", tags: ["pm"] },
        { name: { fr: "Trello · Suite Office", en: "Trello · MS Office" }, tags: ["pm", "po"] },
        { name: "Scrum · planning poker", tags: ["agile", "pm", "po"] },
        { name: "Kanban", tags: ["agile", "pm"] },
        { name: { fr: "Cahier des charges · specs", en: "Requirements · specs" }, tags: ["po", "pm", "client"] },
        { name: { fr: "Conduite du changement", en: "Change management" }, tags: ["pm", "po", "client", "agile", "public"] },
        { name: { fr: "Pilotage d'éditeurs & prestataires", en: "Vendor & contractor management" }, tags: ["pm", "public"] },
        { name: { fr: "Urbanisme SI · architecture", en: "IS architecture" }, tags: ["lead", "pm"] },
      ],
    },
    {
      id: "ai", label: { fr: "IA & R&D", en: "AI & R&D" }, icon: "✦",
      items: [
        { name: { fr: "Vibe coding : Claude Code (Claude Opus 5.5)", en: "Vibe coding: Claude Code (Claude Opus 5.5)" }, tags: ["ai", "dev", "lead"] },
        { name: { fr: "Documentation & specs assistées par IA", en: "AI-assisted docs & specs" }, tags: ["ai", "po", "doc"] },
        { name: { fr: "Prompting pour le code, les tests et la doc", en: "Prompting for code, tests and docs" }, tags: ["ai", "qa"] },
        { name: "Home Assistant · IoT", tags: ["ai"] },
        { name: "Raspberry Pi · Arduino", tags: ["ai"] },
        { name: { fr: "Blockchain (veille)", en: "Blockchain (tech watch)" }, tags: [] },
      ],
    },
  ],

  languages: [
    { name: { fr: "Français", en: "French" }, level: { fr: "Langue maternelle", en: "Native" } },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "Professionnel : 1 an en Australie (2010), équipe roumaine pilotée en anglais depuis 2021", en: "Professional working proficiency: one year in Australia (2010), managing a Romanian team in English since 2021" } },
  ],

  /* ------------------------------------------------------------------ */
  /* Expériences                                                         */
  /* era: "main" = détaillée · "early" = début de carrière (compact)   */
  experiences: [
    {
      id: "concentrix",
      company: "Concentrix Medica",
      sector: { fr: "Services et conseil aux entreprises (santé, secteur public)", en: "Business services & consulting (healthcare, public sector)" },
      logo: "assets/logos/concentrix.jpg",
      domain: "concentrix.com",
      start: "2021-02", end: null,
      location: { fr: "100 % télétravail", en: "Fully remote" }, remote: true,
      role: { fr: "Chef de projet technique", en: "Technical Project Manager" },
      contract: { fr: "CDI", en: "Permanent" },
      era: "main",
      highlights: [
        { text: { fr: "Au quotidien **aux côtés des équipes métier** : je les aide à formuler leur besoin, on écrit **les specs ensemble**, je les accompagne jusqu'à la **recette** et je transmets **en anglais** aux équipes de dev", en: "Working **side by side with business teams** every day: I help them express their needs, we write **the specs together**, I support them through **acceptance testing** and hand over **in English** to the dev teams" }, tags: ["core"] },
        { text: { fr: "**Conduite du changement** : adoption de **GitLab** comme outil central (versioning, workflows, **CI/CD**), formation et accompagnement des équipes techniques **et métier** dans la prise en main", en: "**Change management**: rolled out **GitLab** as the central tool (versioning, workflows, **CI/CD**), trained and coached technical **and business** teams through adoption" }, tags: ["core"] },
        { text: { fr: "Pilotage de projets web de bout en bout avec un DevOps : déploiements **Jenkins**, logs **Grafana**, e-mails hors prod avec **Mailcatcher**", en: "End-to-end delivery of web projects with a DevOps engineer: **Jenkins** deployments, **Grafana** logs, **Mailcatcher** for non-prod e-mails" }, tags: ["pm", "devops", "lead"] },
        { text: { fr: "**Revue de code** des livrables, suivi et correction des **audits de sécurité**", en: "**Code review** of deliverables, follow-up and remediation of **security audits**" }, tags: ["lead", "dev", "security", "qa", "health", "public"] },
        { text: { fr: "**Recettes MOE** et accompagnement des recettes MOA", en: "**QA testing** and support for **user acceptance testing**" }, tags: ["qa", "pm", "po", "client"] },
        { text: { fr: "Suivi des évolutions fonctionnelles et techniques", en: "Tracking functional and technical changes" }, tags: ["pm", "po"] },
      ],
      projects: [
        {
          name: { fr: "Thot : un CRM complet, conçu et développé seul avec l'IA", en: "Thot: a full CRM, designed and built solo with AI" },
          icon: "🤖",
          text: { fr: "Mon dernier projet : un **CRM complet** conçu et développé **seul**, en **vibe coding avec Claude Opus 5.5** (Anthropic). Architecture moderne et **modulaire** : **API** + **PWA**, beaucoup de **tests unitaires et E2E**, **Mailpit** pour les e-mails et **Buggregator** pour le debug et la traque du code mort. Un chantier chiffré pour une équipe sur plusieurs mois, livré en **quelques semaines**.", en: "My latest project: a **full CRM** designed and built **solo**, **vibe coding with Claude Opus 5.5** (Anthropic). Modern, **modular** architecture: **API** + **PWA**, extensive **unit and E2E tests**, **Mailpit** for e-mails and **Buggregator** for debugging and hunting dead code. A job estimated for a team over several months, delivered in **a few weeks**." },
          stack: ["PHP 8.5", "Symfony 7.4 LTS", "API", "PWA", "Claude Opus 5.5", { fr: "Tests unitaires & E2E", en: "Unit & E2E tests" }],
          tags: ["core", "ai", "dev", "lead", "qa"],
        },
        {
          name: { fr: "Galien : CRM multi-projets pour KAM terrain", en: "Galien: multi-project CRM for field KAMs" },
          icon: "💼",
          text: { fr: "Accompagnement du métier et pilotage de la construction du CRM des Key Account Managers. Équipe de dev en Roumanie (Pitech+), en anglais.", en: "Supporting the business and managing the build of the Key Account Managers' CRM. Dev team in Romania (Pitech+), working in English." },
          stack: ["PHP 8.4", "Symfony 7.4 LTS", "React 18"],
          tags: ["core", "health"],
        },
        {
          name: { fr: "Tabac Info Service : gestion des appels N1 & N2", en: "Tabac Info Service: L1 & L2 call management" },
          icon: "📞",
          text: { fr: "Conception et évolution de la plateforme des téléconseillers et tabacologues (client secteur public). Équipe offshore (Pitech+), en anglais.", en: "Design and evolution of the platform used by call agents and tobacco-cessation specialists (public-sector client, France's national quitline). Offshore team (Pitech+), in English." },
          stack: ["PHP 8.4", "Symfony 7.4 LTS", "jQuery 4"],
          tags: ["core", "health", "public"],
        },
        {
          name: { fr: "Reporting Power BI : Tabac Info Service", en: "Power BI reporting: Tabac Info Service" },
          icon: "📊",
          text: { fr: "Pilotage et réalisation d'un gros chantier : **traduction en direct de la base technique** en modèle métier lisible, **100 % en français** pour le client, via des **vues SQL** branchées sur **Power BI**. Chaque variable d'environnement et **constante PHP** traduite en libellé métier.", en: "Led and built a major workstream: a **live translation of the technical database** into a readable business model, **fully in French** for the client, through **SQL views** feeding **Power BI**. Every environment variable and **PHP constant** mapped to a business label." },
          stack: ["SQL", { fr: "Vues SQL", en: "SQL views" }, "Power BI", "PHP"],
          tags: ["data", "po", "pm", "client", "health", "public"],
        },
        {
          name: { fr: "Tests fonctionnels automatisés", en: "Automated functional testing" },
          icon: "🧪",
          text: { fr: "Mise en place et évolution des tests E2E sur plusieurs projets. Migration de la stack de test **Puppeteer + Jest → Playwright**.", en: "Set up and evolved E2E tests across several projects. Migrated the test stack from **Puppeteer + Jest → Playwright**." },
          stack: ["Playwright", "Puppeteer", "Jest"],
          tags: ["qa", "dev", "lead", "devops", "legacy"],
        },
        {
          name: { fr: "Refonte : TIS INPES Facturation", en: "Rewrite: TIS INPES Billing" },
          icon: "🧾",
          text: { fr: "Refonte complète de l'outil de facturation des tabacologues avec l'équipe interne. Migration **PHP 5 sans framework → PHP 8.4 / Symfony 7.4 LTS**.", en: "Full rewrite of the specialists' billing tool with the in-house team. Migration from **framework-less PHP 5 → PHP 8.4 / Symfony 7.4 LTS**." },
          stack: ["PHP 8.4", "Symfony 7.4 LTS"],
          tags: ["legacy", "dev", "lead", "pm", "data", "health", "public"],
        },
        {
          name: { fr: "Reprise iSale : CRM Boehringer Frontline", en: "iSale takeover: Boehringer Frontline CRM" },
          icon: "📋",
          text: { fr: "Reprise et structuration du CRM des équipes terrain et phoning : cahier de l'existant puis cahier des charges, **documentation optimisée avec l'IA**.", en: "Took over and structured the CRM for field and phone sales teams: as-is documentation, then requirements, **documentation improved with AI**." },
          stack: [{ fr: "IA générative", en: "Generative AI" }, "Specs"],
          tags: ["po", "pm", "ai", "doc", "legacy", "health", "client"],
        },
      ],
    },
    {
      id: "cnfpt",
      company: "CNFPT",
      sector: { fr: "Centre national de la fonction publique territoriale", en: "French national centre for local civil service" },
      logo: "assets/logos/cnfpt.jpg",
      domain: "cnfpt.fr",
      start: "2020-09", end: "2020-12",
      location: { fr: "Paris 12e", en: "Paris" },
      role: { fr: "Chef de projet informatique", en: "IT Project Manager" },
      contract: { fr: "Ingénieur territorial contractuel", en: "Contract public-sector engineer" },
      era: "main",
      highlights: [
        { text: { fr: "Pendant la crise sanitaire, j'ai fait un choix réfléchi : le **100 % télétravail** et une vie à la campagne. Autonomie et organisation à distance sont depuis au cœur de ma façon de travailler.", en: "During the pandemic I made a deliberate choice: **100% remote work** and a life in the countryside. Autonomy and remote organisation have been at the heart of how I work ever since." }, tags: ["core"] },
      ],
      projects: [],
    },
    {
      id: "siaap",
      company: "SIAAP",
      sector: { fr: "Assainissement de l'agglomération parisienne · équipe de 5 CP pilotant les applications du SI", en: "Greater Paris wastewater authority · team of 5 PMs running the IS applications" },
      logo: "assets/logos/siaap.png",
      domain: "siaap.fr",
      start: "2019-09", end: "2020-09",
      location: { fr: "Paris 12e", en: "Paris" },
      role: { fr: "Chef de projet informatique", en: "IT Project Manager" },
      contract: { fr: "Ingénieur territorial contractuel", en: "Contract public-sector engineer" },
      era: "main",
      highlights: [],
      projects: [
        {
          name: { fr: "Coriolis : finances publiques", en: "Coriolis: public finance software" },
          icon: "🏛️",
          text: { fr: "Migration Coriolis 4 → 5 : pilotage de l'éditeur **Atos**, planning, déploiements, tuning. Recette et audit : **failles XSS** détectées puis corrigées. MCO de Coriolis 4 et scripts de publication des mandats.", en: "Coriolis 4 → 5 migration: managed the vendor **Atos**, planning, deployments, tuning. Testing and audit: **XSS vulnerabilities** found and fixed. Run & maintenance of Coriolis 4 and payment-publishing scripts." },
          stack: ["Redmine", "Audit", { fr: "MCO", en: "Run" }],
          tags: ["core", "legacy", "public"],
        },
        {
          name: { fr: "GitLab : conduite du changement dans le SI", en: "GitLab: change management across the organisation" },
          icon: "🦊",
          text: { fr: "Installation, puis **accompagnement au changement** et **formation Git** des équipes (CP, système, infra) et des **comptables** pour la recette. Doc enrichie d'un **schéma d'architecture dynamique** généré par un outil **open source que j'ai développé**.", en: "Installed it, then led **change management** and **Git training** for teams (PMs, sysadmins, infra) and for **accountants** doing acceptance testing. Documentation enhanced with a **dynamic architecture diagram** generated by an **open-source tool I built**." },
          stack: ["GitLab", "Git", "Open source"],
          tags: ["core", "client"],
        },
        {
          name: { fr: "Carl 5 : GMAO", en: "Carl 5: maintenance management (CMMS)" },
          icon: "⚡",
          text: { fr: "Suivi de l'éditeur pour la correction des failles XSS après audit. **Tests de performance JMeter en cluster** qui ont mis en évidence des problèmes de performance.", en: "Followed up the vendor on XSS fixes after an audit. **Clustered JMeter load tests** that exposed performance issues." },
          stack: ["JMeter", { fr: "Sécurité", en: "Security" }],
          tags: ["qa", "security", "pm", "devops", "public"],
        },
        {
          name: { fr: "Alfresco : GED", en: "Alfresco: document management" },
          icon: "📂",
          text: { fr: "Reprise après installation par un prestataire, pilotage du prestataire Atol. Déploiements automatisés **Ansible**, **SSO** avec OpenAM, mise en place d'un **cluster PostgreSQL**.", en: "Took over after a contractor's install, managed the contractor Atol. Automated **Ansible** deployments, **SSO** with OpenAM, set up a **PostgreSQL cluster**." },
          stack: ["Ansible", "OpenAM", "PostgreSQL"],
          tags: ["devops", "pm", "data", "security", "legacy"],
        },
        {
          name: { fr: "Divers", en: "Other" },
          icon: "🐧",
          text: { fr: "Étude d'impact d'un changement de sAMAccountName dans l'Active Directory. Harmonisation des configurations des serveurs Linux (bashrc, alias, env, proxy, git).", en: "Impact study of an Active Directory sAMAccountName change. Standardised Linux server configurations (bashrc, aliases, env, proxy, git)." },
          stack: ["Linux", "AD"],
          tags: ["devops"],
        },
      ],
    },
    {
      id: "dila",
      company: "DILA",
      sector: { fr: "Direction de l'information légale et administrative (services du Premier ministre)", en: "French Directorate of Legal and Administrative Information (Prime Minister's services)" },
      logo: "assets/logos/dila.png",
      domain: "dila.premier-ministre.gouv.fr",
      start: "2015-04", end: "2019-08",
      location: { fr: "Paris 15e", en: "Paris" },
      role: { fr: "Lead dev / Chef de projet technique", en: "Lead Developer / Technical Project Manager" },
      contract: { fr: "Agent contractuel", en: "Public-sector contract" },
      era: "main",
      intro: { fr: "Maintenance et développement des sites de la DILA : **BOAMP** et **BODACC** (eZ Publish 4.6, migration vers eZ 6).", en: "Maintenance and development of DILA's websites: **BOAMP** (public procurement notices) and **BODACC** (official company announcements), on eZ Publish 4.6 with a migration to eZ 6." },
      highlights: [
        { text: { fr: "**Encadrement** de 2 apprentis et de prestataires Capgemini, sur site et à distance", en: "**Managed** 2 apprentices and Capgemini contractors, on site and remotely" }, tags: ["core"] },
        { text: { fr: "Mise en place de **GitLab** (versioning, tickets, wiki), **migration SVN → Git** et accompagnement des équipes au changement", en: "Rolled out **GitLab** (versioning, tickets, wiki), **migrated SVN → Git** and coached teams through the change" }, tags: ["devops", "lead", "pm", "doc", "legacy", "client"] },
        { text: { fr: "Remplacement du moteur de recherche Exalead par **Elasticsearch**. Refonte de l'indexation des flux de fichiers **XML**", en: "Replaced the Exalead search engine with **Elasticsearch**. Redesigned the indexing of **XML** file feeds" }, tags: ["data", "dev", "lead", "legacy"] },
        { text: { fr: "Architecture des futurs projets **JO 2018** : Symfony 3.4, Elasticsearch 6.1, bundles et héritage pour mutualiser le code, **API-first prêt pour l'open data**", en: "Architecture of the new **Official Journal (JO) 2018** projects: Symfony 3.4, Elasticsearch 6.1, shared bundles and inheritance, **API-first, open-data ready**" }, tags: ["lead", "dev", "data", "public"] },
        { text: { fr: "POC **JAMstack** (Hugo, Netlify, Directus) et POC **API Platform**", en: "**JAMstack** POC (Hugo, Netlify, Directus) and **API Platform** POC" }, tags: ["dev", "lead", "ai"] },
        { text: { fr: "Tests **PHPUnit** et **Behat**", en: "**PHPUnit** and **Behat** tests" }, tags: ["qa", "dev"] },
        { text: { fr: "Flux de tickets sur Jira, Mantis et GLPI", en: "Ticket flow on Jira, Mantis and GLPI" }, tags: ["pm", "po", "agile"] },
        { text: { fr: "Suivi de la migration d'infrastructure du datacenter Atos Worldline. Dev sur VM CentOS 7 configurée comme la prod RedHat", en: "Followed the Atos Worldline datacenter migration. Development on a CentOS 7 VM mirroring the RedHat production" }, tags: ["devops", "pm", "public"] },
      ],
      projects: [],
      trainings: [
        { fr: "eZ Publish 5.3 développeur (2015)", en: "eZ Publish 5.3 developer (2015)" },
        "Git Total, Delicious Insights (2017)",
        "Elasticsearch 5, Linagora (2017)",
        "Symfony Live Paris (2018)",
        "AWS Architecting & AWS Developing (2018)",
      ],
    },
    {
      id: "bookeen",
      company: "Bookeen",
      sector: { fr: "Liseuses et librairie numérique", en: "E-readers and e-book store" },
      logo: "assets/logos/bookeen.png",
      domain: "bookeen.com",
      start: "2013-12", end: "2015-03",
      location: { fr: "Paris 13e", en: "Paris" },
      role: { fr: "Développeur web", en: "Web Developer" },
      contract: { fr: "CDI", en: "Permanent" },
      era: "main",
      highlights: [
        { text: { fr: "Librairies en **marque blanche** (Bookeen, Nolim, Relay) sous Symfony 1.4, **back-office commun en plugins**", en: "**White-label** e-book stores (Bookeen, Nolim, Relay) on Symfony 1.4, **shared back-office refactored into plugins**" }, tags: ["core", "legacy"] },
        { text: { fr: "Responsable du **catalogue de moissonnage d'ebooks** : MongoDB puis **Elasticsearch**, relation directe avec les agrégateurs (flux **ONIX**)", en: "Owner of the **e-book harvesting catalogue**: MongoDB then **Elasticsearch**, direct relationship with aggregators (**ONIX** feeds)" }, tags: ["data", "dev", "pm", "client"] },
        { text: { fr: "File d'attente des acquisitions d'ebooks avec Silex et **RabbitMQ**", en: "E-book purchase queue with Silex and **RabbitMQ**" }, tags: ["dev", "data"] },
        { text: { fr: "**Scrum** (3 à 4 devs et 1 graphiste) : animation des stand-ups, planning poker, suivi des sprints sur Jira et Kanban", en: "**Scrum** (3–4 devs and 1 designer): ran stand-ups and planning poker, tracked sprints in Jira and Kanban" }, tags: ["agile", "pm", "po", "lead"] },
        { text: { fr: "Tests **PHPUnit** et **Behat**, refactoring", en: "**PHPUnit** and **Behat** tests, refactoring" }, tags: ["qa", "dev", "legacy"] },
        { text: { fr: "Blogs WordPress, boutique Magento, site vitrine Symfony 1.4", en: "WordPress blogs, Magento shop, Symfony 1.4 showcase site" }, tags: ["dev"] },
      ],
      projects: [],
    },
    {
      id: "atipik",
      company: "Atipik",
      sector: { fr: "Site de coupons de réduction", en: "Discount coupons website" },
      logo: "assets/logos/atipik.png",
      domain: null,
      start: "2011-11", end: "2013-06",
      location: "Marseille",
      role: { fr: "Développeur web", en: "Web Developer" },
      contract: { fr: "CDI", en: "Permanent" },
      era: "main",
      highlights: [
        { text: { fr: "Reprise du projet en interne, front et back-office (Zend 1), marques blanches de l'intégration jusqu'au suivi", en: "Brought the project in-house, front and back office (Zend 1), white-label sites from integration to follow-up" }, tags: ["core", "legacy"] },
        { text: { fr: "**Refonte complète en Symfony 2** + Bootstrap, maintenue jusqu'à Symfony 2.1", en: "**Full rewrite in Symfony 2** + Bootstrap, kept up to date to Symfony 2.1" }, tags: ["dev", "lead", "legacy"] },
        { text: { fr: "Sécurisation de la plateforme avec des tests unitaires (**Atoum**) et fonctionnels (**Behat**)", en: "Secured the platform with unit (**Atoum**) and functional (**Behat**) tests" }, tags: ["qa", "dev", "lead", "legacy"] },
        { text: { fr: "Transfert de connaissances à la nouvelle équipe", en: "Knowledge transfer to the new team" }, tags: ["lead", "doc", "client"] },
      ],
      projects: [],
    },
    {
      id: "digitick",
      company: "Digitick",
      sector: { fr: "Billetterie en ligne", en: "Online ticketing" },
      logo: "assets/logos/digitick.png",
      domain: "digitick.com",
      start: "2011-05", end: "2011-10",
      location: "Marseille",
      role: { fr: "Développeur web", en: "Web Developer" },
      era: "early",
      summary: { fr: "Front et back-office, billetteries externes sur le CMS maison (PHP 5, JS, Ajax, SQL).", en: "Front and back office, external ticketing sites on the in-house CMS (PHP 5, JS, Ajax, SQL)." },
    },
    {
      id: "pixmania",
      company: "Pixmania · E-merchant",
      sector: "E-commerce",
      logo: "assets/logos/pixmania.png",
      domain: "pixmania.com",
      start: "2009-04", end: "2010-02",
      location: "Paris",
      role: { fr: "Développeur web", en: "Web Developer" },
      era: "early",
      summary: { fr: "Site E-merchant (WordPress, plugins maison) et Net-Diffuseur, un e-commerce B2B pour la presse, sur le framework interne.", en: "E-merchant website (WordPress, custom plugins) and Net-Diffuseur, a B2B e-commerce site for the press, on the in-house framework." },
    },
    {
      id: "mlg",
      company: "MLG Consulting",
      sector: { fr: "Événementiel", en: "Events" },
      logo: "assets/logos/mlg.jpg",
      domain: null,
      start: "2008-11", end: "2009-04",
      location: "Paris",
      role: { fr: "Analyste programmeur (alternance)", en: "Developer (work-study)" },
      era: "early",
      summary: { fr: "Interfaces d'administration de bases de données (PHP 5 OO, MySQL, jQuery), CMS maison, réseau de l'accueil sur les événements.", en: "Database admin interfaces (PHP 5 OO, MySQL, jQuery), in-house CMS, on-site network at events." },
    },
    {
      id: "echovox",
      company: "Echovox",
      sector: { fr: "Contenus SMS+", en: "Premium SMS content" },
      logo: "assets/logos/echovox.png",
      domain: null,
      start: "2007-10", end: "2008-10",
      location: "Neuilly-sur-Seine",
      role: { fr: "Analyste programmeur (alternance)", en: "Developer (work-study)" },
      era: "early",
      summary: { fr: "Interfaces d'administration et maintenance des bases de données (PHP, MySQL, jQuery).", en: "Admin interfaces and database maintenance (PHP, MySQL, jQuery)." },
    },
    {
      id: "viamichelin",
      company: "ViaMichelin",
      sector: { fr: "Itinéraires et GPS", en: "Route planning & GPS" },
      logo: "assets/logos/viamichelin.png",
      domain: "viamichelin.fr",
      start: "2007-07", end: "2007-10",
      location: "Boulogne-Billancourt",
      role: { fr: "Testeur technique web & GPS", en: "Web & GPS Test Engineer" },
      era: "early",
      summary: { fr: "Tests de la plateforme web et des GPS : tests de roulage en France, au Benelux et en Italie du Nord, bugs remontés dans Mantis.", en: "Testing of the web platform and GPS devices: road tests across France, Benelux and northern Italy, bugs reported in Mantis." },
    },
    {
      id: "serge-docteur",
      company: "Serge Docteur",
      sector: { fr: "Vente de matériel informatique", en: "IT hardware retail" },
      logo: null, domain: null,
      start: "2005-11", end: "2005-12",
      location: { fr: "Télétravail", en: "Remote" }, remote: true,
      role: { fr: "Développeur PHP (stage)", en: "PHP Developer (internship)" },
      era: "early",
      summary: { fr: "Catalogue en ligne, mises en ligne et bases de données. Mon premier poste… déjà en télétravail !", en: "Online catalogue, publishing and databases. My first job… already remote!" },
    },
    {
      id: "tbc",
      company: "Télécom Broadcast Communication",
      sector: { fr: "Technologies broadcast", en: "Broadcast technology" },
      logo: null, domain: null,
      start: "2004-05", end: "2004-06",
      location: "Paris",
      role: { fr: "Webmestre (stage)", en: "Webmaster (internship)" },
      era: "early",
      summary: { fr: "Intranet d'administration de la base produits.", en: "Intranet to manage the product database." },
    },
  ],

  /* ------------------------------------------------------------------ */
  education: [
    { year: "2008-2009", school: "IP-Formation", location: "Paris", title: { fr: "Certifications Zend PHP & MySQL Administrator (prépa)", en: "Zend PHP & MySQL Administrator certification prep" }, note: { fr: "En alternance chez MLG Consulting", en: "Work-study at MLG Consulting" } },
    { year: "2007-2008", school: "IEF2I", location: "Vincennes", title: { fr: "DEESWEB, option web (Bac+3)", en: "DEESWEB, European higher diploma in web (Bachelor level)" }, note: { fr: "En alternance chez Echovox", en: "Work-study at Echovox" } },
    { year: "2004-2007", school: "ETS", location: "Paris", title: { fr: "BTS Informatique de gestion, option développeur", en: "2-year technical degree (BTS) in business IT, software development" }, note: { fr: "Formation continue", en: "Continuing education" } },
    { year: "2003-2004", school: "Lycée Siegfried", location: "Paris", title: { fr: "Bac STT, option informatique de gestion", en: "Baccalauréat (high-school diploma), business IT" }, note: null },
  ],

  /* ------------------------------------------------------------------ */
  /* Side projects / labo perso                                          */
  lab: [
    { text: { fr: "**Vibe coding** : apps et jeux publiés (quittances de loyer, états des lieux hors ligne, PWA…) sur `v20100t.github.io/vibecoding`", en: "**Vibe coding**: published apps and games (rent receipts, offline inventory PWA…) at `v20100t.github.io/vibecoding`" }, tags: ["core"] },
    { text: { fr: "Domotique : **Home Assistant**, Raspberry Pi, Arduino, IoT", en: "Home automation: **Home Assistant**, Raspberry Pi, Arduino, IoT" }, tags: ["core"] },
    { text: { fr: "Outil **open source** de schémas d'architecture dynamiques (extraits de DAT)", en: "**Open-source** tool generating dynamic architecture diagrams" }, tags: ["core"] },
    { text: { fr: "Temps réel : Node.js, Socket.IO, ReactPHP", en: "Real-time: Node.js, Socket.IO, ReactPHP" }, tags: ["dev", "ai"] },
    { text: { fr: "Veille et bidouille : **IA**, open data, blockchain", en: "Tinkering and tech watch: **AI**, open data, blockchain" }, tags: ["core"] },
  ],

  /* ==================================================================
   *  PROFILS : un CV ciblé par profil (cv.html?p=<slug>&lang=fr|en)
   *  - focus      : tags mis en avant (filtrent et trient les puces)
   *  - skillOrder : ordre des groupes de compétences
   *  - keywords   : mots-clés (ATS) affichés sous l'accroche
   *  - jobTitles  : intitulés de poste correspondants (menu uniquement)
   * ================================================================== */
  profiles: [
    {
      slug: "chef-projet-technique",
      icon: "🧭",
      menuLabel: { fr: "Chef de projet technique", en: "Technical Project Manager" },
      title: { fr: "Chef de projet technique web", en: "Technical Project Manager (web)" },
      tagline: { fr: "Je fais le lien entre le métier, les devs et la prod.", en: "I connect the business, the developers and production." },
      pitch: {
        fr: "Chef de projet technique en **full remote depuis 2020**, ancien développeur et lead dev, avec près de 20 ans de web. Je pilote de bout en bout des applications **PHP / Symfony** critiques (santé, secteur public) avec des équipes **offshore en anglais** : specs, CI/CD, revue de code, recette, sécurité. Au quotidien **aux côtés du métier**, je l'aide à formuler son besoin et l'accompagne jusqu'à la recette. Dernier projet : un **CRM complet développé seul avec l'IA**.",
        en: "Technical project manager, **fully remote since 2020**, former developer and lead dev with almost 20 years in web. I run business-critical **PHP / Symfony** applications end to end (healthcare, public sector) with **offshore teams, in English**: specs, CI/CD, code review, testing, security. I work **side by side with the business** every day, from needs to acceptance. Latest project: a **full CRM built solo with AI**.",
      },
      focus: ["pm", "po", "lead", "devops", "qa", "agile", "security", "client", "ai"],
      skillOrder: ["pm", "devops", "qa", "stack", "data", "ai"],
      keywords: { fr: ["Gestion de projet", "MOE / MOA", "CI/CD", "Symfony", "Équipes offshore", "Agile", "Recette", "Sécurité applicative", "Conduite du changement"], en: ["Project management", "Delivery", "CI/CD", "Symfony", "Offshore teams", "Agile", "QA", "Application security", "Change management"] },
      jobTitles: {
        fr: ["Chef de projet technique", "Chef de projet web", "Chef de projet IT / informatique", "Chef de projet digital", "Responsable de projet applicatif", "Chef de projet MOE", "Coordinateur technique", "Responsable delivery"],
        en: ["Technical Project Manager", "IT Project Manager", "Web Project Manager", "Digital Project Manager", "Delivery Manager", "Technical Program Manager", "Application Manager"],
      },
    },
    {
      slug: "tech-lead",
      icon: "🛠️",
      menuLabel: { fr: "Tech Lead PHP / Symfony", en: "PHP / Symfony Tech Lead" },
      title: { fr: "Tech Lead PHP / Symfony", en: "PHP / Symfony Tech Lead" },
      tagline: { fr: "De Symfony 1.4 à 7.4 LTS : j'ai tout vu, j'ai tout migré.", en: "From Symfony 1.4 to 7.4 LTS: seen it all, migrated it all." },
      pitch: {
        fr: "Développeur puis lead dev depuis **2004**, j'ai connu toutes les versions de **Symfony** et mené des migrations de **PHP 5 sans framework vers PHP 8.4 / Symfony 7.4 LTS**. Je conçois des architectures **API-first**, j'installe les pratiques qui tiennent dans la durée (Git flow, **CI/CD**, revue de code, **tests automatisés**) et j'encadre des équipes, en France comme en Roumanie. Dernier projet : un **CRM complet en PHP 8.5 / Symfony LTS**, API + PWA, très testé, développé **seul avec Claude** en quelques semaines.",
        en: "Developer then lead dev since **2004**, I have worked with every version of **Symfony** and led migrations from **framework-less PHP 5 to PHP 8.4 / Symfony 7.4 LTS**. I design **API-first** architectures, set up practices that last (Git flow, **CI/CD**, code review, **automated tests**) and lead teams in France and Romania. Latest project: a **full CRM on PHP 8.5 / Symfony LTS**, API + PWA, heavily tested, built **solo with Claude** in a few weeks.",
      },
      focus: ["lead", "dev", "legacy", "devops", "qa", "data", "security", "ai"],
      skillOrder: ["stack", "devops", "qa", "data", "ai", "pm"],
      keywords: { fr: ["PHP 8.4", "Symfony 7.4", "API Platform", "Architecture", "Code review", "CI/CD", "Tests", "Elasticsearch", "Migration legacy", "PHP 8.5", "Vibe coding"], en: ["PHP 8.4", "Symfony 7.4", "API Platform", "Architecture", "Code review", "CI/CD", "Testing", "Elasticsearch", "Legacy migration", "PHP 8.5", "Vibe coding"] },
      jobTitles: {
        fr: ["Tech Lead PHP", "Lead développeur Symfony", "Développeur PHP senior", "Référent technique", "Architecte applicatif PHP", "Lead dev back-end"],
        en: ["PHP Tech Lead", "Lead PHP Developer", "Senior Symfony Developer", "Senior Backend Engineer (PHP)", "Staff Engineer", "Software Architect"],
      },
    },
    {
      slug: "modernisation-legacy",
      icon: "🏗️",
      menuLabel: { fr: "Modernisation / migration legacy", en: "Legacy modernisation" },
      title: { fr: "Consultant modernisation & migration legacy", en: "Legacy Modernisation & Migration Consultant" },
      tagline: { fr: "Votre vieux PHP ne me fait pas peur : je l'ai souvent écrit, je sais le migrer.", en: "Old PHP doesn't scare me: I wrote plenty of it, and I know how to migrate it." },
      pitch: {
        fr: "Ma spécialité : **reprendre l'existant et le faire passer au présent** sans casser la prod. **PHP 5 sans framework → PHP 8.4 / Symfony 7.4 LTS**, Zend 1 → Symfony 2, eZ Publish 4 → 6, **SVN → Git**, Exalead → **Elasticsearch**, Puppeteer → **Playwright**. Je commence par documenter l'existant (cahier de l'existant, aidé par l'**IA**), je sécurise avec des **tests**, puis je migre par étapes avec **CI/CD**. Full remote depuis 2020.",
        en: "My speciality: **taking over legacy systems and bringing them up to date** without breaking production. **Framework-less PHP 5 → PHP 8.4 / Symfony 7.4 LTS**, Zend 1 → Symfony 2, eZ Publish 4 → 6, **SVN → Git**, Exalead → **Elasticsearch**, Puppeteer → **Playwright**. I start by documenting what exists (with help from **AI**), secure it with **tests**, then migrate step by step with **CI/CD**. Fully remote since 2020.",
      },
      focus: ["legacy", "lead", "dev", "qa", "devops", "data", "doc", "ai"],
      hot: ["legacy", "qa", "lead"],
      skillOrder: ["stack", "qa", "devops", "data", "pm", "ai"],
      keywords: { fr: ["Migration PHP", "Symfony", "Legacy", "Refonte", "Dette technique", "Tests de non-régression", "SVN → Git", "Elasticsearch", "Audit de code"], en: ["PHP migration", "Symfony upgrade", "Legacy code", "Rewrite", "Technical debt", "Regression testing", "SVN → Git", "Elasticsearch", "Code audit"] },
      jobTitles: {
        fr: ["Consultant modernisation applicative", "Expert migration PHP / Symfony", "Tech Lead refonte", "Architecte modernisation SI", "Consultant dette technique", "Développeur PHP senior (reprise d'existant)"],
        en: ["Legacy Modernisation Consultant", "Application Modernisation Engineer", "PHP Migration Specialist", "Symfony Upgrade Consultant", "Replatforming Lead", "Technical Debt Consultant"],
      },
    },
    {
      slug: "qa-automation",
      icon: "🧪",
      menuLabel: { fr: "QA / Test automation", en: "QA / Test automation" },
      title: { fr: "QA Engineer / Test automation", en: "QA Engineer / Test Automation" },
      tagline: { fr: "Un bug trouvé en recette, c'est un bug qui n'ira pas en prod.", en: "A bug caught in testing is a bug that never reaches production." },
      pitch: {
        fr: "J'ai commencé comme **testeur technique chez ViaMichelin** et je n'ai jamais lâché la qualité depuis : **PHPUnit, Atoum, Behat**, puis des tests E2E que j'ai fait migrer de **Puppeteer + Jest vers Playwright**, et des **tests de charge JMeter en cluster**. Chef de projet technique en full remote, j'organise les **recettes MOE / MOA**, je suis les **audits de sécurité** et j'intègre les tests dans la **CI/CD**. J'utilise l'IA pour écrire et maintenir les scénarios.",
        en: "I started as a **test engineer at ViaMichelin** and have cared about quality ever since: **PHPUnit, Atoum, Behat**, then E2E tests I migrated from **Puppeteer + Jest to Playwright**, and **clustered JMeter load tests**. As a fully remote technical PM, I run **QA and user acceptance testing**, follow up **security audits** and plug tests into **CI/CD**. I use AI to write and maintain test scenarios.",
      },
      focus: ["qa", "security", "devops", "dev", "po", "ai"],
      skillOrder: ["qa", "devops", "stack", "pm", "data", "ai"],
      keywords: { fr: ["Playwright", "Test automation", "E2E", "Behat / BDD", "PHPUnit", "JMeter", "Recette", "CI/CD", "Sécurité"], en: ["Playwright", "Test automation", "E2E", "Behat / BDD", "PHPUnit", "JMeter", "UAT", "CI/CD", "Security"] },
      jobTitles: {
        fr: ["QA Engineer", "Ingénieur test / automatisation", "Test Lead", "Responsable recette", "Ingénieur qualité logicielle", "SDET"],
        en: ["QA Engineer", "Test Automation Engineer", "SDET", "QA Lead", "Quality Engineer", "Test Manager"],
      },
    },
    {
      slug: "product-owner",
      icon: "🎯",
      menuLabel: { fr: "Product Owner technique", en: "Technical Product Owner" },
      title: { fr: "Product Owner technique", en: "Technical Product Owner" },
      tagline: { fr: "Je traduis le besoin métier en tickets que les devs comprennent.", en: "I turn business needs into tickets developers actually understand." },
      pitch: {
        fr: "Ancien développeur devenu chef de projet, je parle **aussi bien au métier qu'aux devs**. J'aide les équipes métier (santé, secteur public) à rédiger **specs et tickets**, j'écris des **cahiers des charges**, je priorise et je fais le lien, **en anglais**, avec une équipe de dev en Roumanie. Pratiquant **Scrum / Kanban** depuis 2013, j'utilise l'**IA** pour structurer la documentation et accélérer la rédaction.",
        en: "A former developer turned project manager, I speak **to business people and developers alike**. I help business teams (healthcare, public sector) write **specs and tickets**, draft **requirements documents**, prioritise, and act as the link, **in English**, with a dev team in Romania. Practising **Scrum / Kanban** since 2013, I use **AI** to structure documentation and write faster.",
      },
      focus: ["po", "pm", "agile", "client", "qa", "data", "ai", "doc"],
      skillOrder: ["pm", "qa", "data", "ai", "stack", "devops"],
      keywords: { fr: ["Product Owner", "User stories", "Backlog", "Cahier des charges", "Scrum", "Kanban", "Recette MOA", "Jira", "Anglais", "Conduite du changement"], en: ["Product Owner", "User stories", "Backlog", "Requirements", "Scrum", "Kanban", "UAT", "Jira", "English", "Change management"] },
      jobTitles: {
        fr: ["Product Owner", "Product Owner technique", "Chef de projet AMOA", "Business Analyst", "Chef de produit technique", "Analyste fonctionnel", "Proxy PO"],
        en: ["Product Owner", "Technical Product Owner", "Business Analyst", "Technical Product Manager", "Functional Analyst", "Requirements Engineer"],
      },
    },
    {
      slug: "scrum-delivery",
      icon: "🔄",
      menuLabel: { fr: "Scrum Master / Delivery Manager", en: "Scrum Master / Delivery Manager" },
      title: { fr: "Scrum Master / Delivery Manager", en: "Scrum Master / Delivery Manager" },
      tagline: { fr: "Des équipes distribuées qui livrent, sans réunionite.", en: "Distributed teams that ship, without meeting overload." },
      pitch: {
        fr: "J'anime des équipes agiles depuis **2013** : stand-ups, **planning poker**, suivi de sprints et **Kanban**. Depuis 2021, je fais livrer en **full remote** une équipe de dev **en Roumanie, en anglais**, sur des produits santé et secteur public : backlog clair, specs prêtes, **CI/CD** et **recettes** qui ne bloquent pas. Ancien développeur, je comprends les contraintes des devs ; proche du métier, j'**accompagne le changement** (adoption de GitLab dans 3 organisations).",
        en: "I have been running agile teams since **2013**: stand-ups, **planning poker**, sprint tracking and **Kanban**. Since 2021 I have been driving delivery, **fully remote**, for a dev team **in Romania, in English**, on healthcare and public-sector products: clear backlog, ready specs, **CI/CD** and **testing** that don't block. As a former developer I understand developers' constraints; close to the business, I **drive change** (GitLab adoption in 3 organisations).",
      },
      focus: ["agile", "pm", "po", "lead", "client", "qa", "doc", "devops"],
      skillOrder: ["pm", "qa", "devops", "stack", "data", "ai"],
      keywords: { fr: ["Scrum", "Kanban", "Delivery", "Équipes distribuées", "Offshore", "Amélioration continue", "Jira", "GitLab", "Anglais", "Conduite du changement"], en: ["Scrum", "Kanban", "Delivery", "Distributed teams", "Offshore", "Continuous improvement", "Jira", "GitLab", "Remote-first", "Change management"] },
      jobTitles: {
        fr: ["Scrum Master", "Delivery Manager", "Agile Coach (junior)", "Chef de projet agile", "Release Train Engineer", "Responsable delivery offshore"],
        en: ["Scrum Master", "Delivery Manager", "Agile Delivery Lead", "Agile Project Manager", "Release Manager", "Engineering Program Manager"],
      },
    },
    {
      slug: "data",
      icon: "📊",
      menuLabel: { fr: "Data analyst / BI", en: "Data analyst / BI" },
      title: { fr: "Data analyst / Analytics engineer (SQL, Power BI)", en: "Data Analyst / Analytics Engineer (SQL, Power BI)" },
      tagline: { fr: "Je rends lisible une base technique : du SQL brut au tableau de bord Power BI.", en: "I make technical databases readable: from raw SQL to Power BI dashboards." },
      pitch: {
        fr: "Près de 20 ans à concevoir et exploiter des bases de données : **modélisation Merise**, **SQL** (MySQL, PostgreSQL, Oracle, SQL Server), MongoDB, **Elasticsearch**. Dernier gros chantier : un **reporting Power BI** pour Tabac Info Service, avec des **vues SQL** qui traduisent en direct la base technique en modèle métier **100 % en français**, jusqu'aux variables d'environnement et constantes PHP. J'automatise avec **Python** et l'**IA**.",
        en: "Almost 20 years designing and running databases: **Merise data modelling**, **SQL** (MySQL, PostgreSQL, Oracle, SQL Server), MongoDB, **Elasticsearch**. Latest big workstream: **Power BI reporting** for France's national quitline, built on **SQL views** that translate the technical database live into a business model **fully in French**, down to environment variables and PHP constants. I automate with **Python** and **AI**.",
      },
      focus: ["data", "po", "ai", "devops", "dev", "client"],
      hot: ["data"],
      skillOrder: ["data", "stack", "ai", "devops", "qa", "pm"],
      keywords: { fr: ["SQL", "Power BI", "Vues SQL", "Modélisation", "Python", "PostgreSQL", "Elasticsearch", "Reporting", "Data quality"], en: ["SQL", "Power BI", "SQL views", "Data modelling", "Python", "PostgreSQL", "Elasticsearch", "Reporting", "Data quality"] },
      jobTitles: {
        fr: ["Data Analyst", "Analytics Engineer", "Consultant BI / Power BI", "Développeur BI", "Chef de projet data / BI", "Data Engineer (junior)"],
        en: ["Data Analyst", "Analytics Engineer", "BI Developer", "Power BI Consultant", "BI Project Manager", "Data Engineer"],
      },
    },
    {
      slug: "ia-automatisation",
      icon: "🤖",
      menuLabel: { fr: "Intégrateur IA & automatisation", en: "AI integration & automation" },
      title: { fr: "Intégrateur IA & automatisation", en: "AI Integration & Automation Engineer" },
      tagline: { fr: "Geek depuis toujours, l'IA est mon nouveau terrain de jeu, avec près de 20 ans de prod derrière moi.", en: "A lifelong geek: AI is my new playground, backed by almost 20 years in production." },
      pitch: {
        fr: "Développeur, lead dev puis chef de projet technique, j'intègre l'**IA générative** dans le quotidien des équipes : **vibe coding**, génération de tests, **doc et cahiers des charges assistés par IA**. Dernière preuve : **Thot**, un CRM complet (API, PWA, tests unitaires et E2E) développé **seul avec Claude Opus 5.5**, livré en quelques semaines au lieu de plusieurs mois. Mon atout : faire passer un POC en production (**CI/CD, sécurité, recette**) tout en parlant au métier. Côté perso : **Home Assistant, Raspberry Pi, Arduino**.",
        en: "Developer, lead dev and then technical PM, I bring **generative AI** into teams' daily work: **vibe coding**, test generation, **AI-assisted documentation and requirements**. Latest proof: **Thot**, a full CRM (API, PWA, unit and E2E tests) built **solo with Claude Opus 5.5**, delivered in a few weeks instead of several months. My edge: taking a POC to production (**CI/CD, security, testing**) while talking to the business. On the side: **Home Assistant, Raspberry Pi, Arduino**.",
      },
      focus: ["ai", "dev", "devops", "po", "doc", "data"],
      skillOrder: ["ai", "stack", "data", "devops", "qa", "pm"],
      keywords: { fr: ["IA générative", "Prompt engineering", "Automatisation", "Vibe coding", "Python", "Node.js", "PHP / Symfony", "API", "IoT", "Claude Code", "PWA"], en: ["Generative AI", "Prompt engineering", "Automation", "Vibe coding", "Python", "Node.js", "PHP / Symfony", "APIs", "IoT", "Claude Code", "PWA"] },
      jobTitles: {
        fr: ["Intégrateur IA", "Ingénieur IA générative", "Consultant IA / automatisation", "Développeur IA", "Chef de projet IA", "AI Champion / référent IA"],
        en: ["AI Integration Engineer", "AI Automation Engineer", "GenAI Engineer", "AI Solutions Engineer", "AI Product Engineer", "AI Project Manager"],
      },
    },
    {
      slug: "devops",
      icon: "🚀",
      menuLabel: { fr: "DevOps / Release manager", en: "DevOps / Release manager" },
      title: { fr: "DevOps / Release manager", en: "DevOps Engineer / Release Manager" },
      tagline: { fr: "J'ai installé GitLab dans trois organisations. Le déploiement, ça me connaît.", en: "I've rolled out GitLab in three organisations. Shipping is what I do." },
      pitch: {
        fr: "J'ai déployé **GitLab et la CI/CD** dans trois organisations, avec les migrations **SVN → Git** et la formation des équipes qui vont avec. J'automatise avec **Jenkins** et **Ansible**, je supervise avec **Grafana / Sentry**, je monte des **clusters PostgreSQL** et des tests de charge **JMeter**. Formé à **AWS** (Architecting / Developing), à l'aise sur Linux (RedHat, CentOS, Debian) et en full remote depuis 2020.",
        en: "I have rolled out **GitLab and CI/CD** in three organisations, along with **SVN → Git** migrations and team training. I automate with **Jenkins** and **Ansible**, monitor with **Grafana / Sentry**, and set up **PostgreSQL clusters** and **JMeter** load tests. **AWS**-trained (Architecting / Developing), comfortable on Linux (RedHat, CentOS, Debian), fully remote since 2020.",
      },
      focus: ["devops", "qa", "security", "lead", "legacy", "data"],
      skillOrder: ["devops", "qa", "data", "stack", "pm", "ai"],
      keywords: { fr: ["GitLab CI", "Jenkins", "Ansible", "AWS", "Linux", "Monitoring", "Release management", "Migration Git", "PostgreSQL"], en: ["GitLab CI", "Jenkins", "Ansible", "AWS", "Linux", "Monitoring", "Release management", "Git migration", "PostgreSQL"] },
      jobTitles: {
        fr: ["Ingénieur DevOps", "Release Manager", "Responsable intégration / déploiement", "Ingénieur CI/CD", "Build & Release Engineer", "Administrateur GitLab"],
        en: ["DevOps Engineer", "Release Manager", "CI/CD Engineer", "Build & Release Engineer", "Platform Engineer", "GitLab Administrator"],
      },
    },
    {
      slug: "cp-sante",
      icon: "🩺",
      menuLabel: { fr: "Chef de projet santé / pharma", en: "Healthcare / pharma PM" },
      title: { fr: "Chef de projet IT santé & pharma", en: "IT Project Manager, Healthcare & Pharma" },
      tagline: { fr: "CRM pharma, ligne d'aide nationale, facturation de soignants : la santé, c'est mon quotidien depuis 2021.", en: "Pharma CRM, national helpline, clinician billing: healthcare has been my daily work since 2021." },
      pitch: {
        fr: "Depuis 2021, je pilote en **full remote** des applications du **secteur santé** : le CRM **Galien** des Key Account Managers, la reprise du CRM **Boehringer** iSale, la plateforme **Tabac Info Service** des téléconseillers et tabacologues, la refonte de la **facturation des tabacologues** et son **reporting Power BI**. Je travaille au quotidien **aux côtés du métier** (besoin, specs, recette), je fais le lien avec une équipe de dev offshore **en anglais** et je garantis la qualité : **recettes, sécurité, CI/CD**.",
        en: "Since 2021 I have been running **healthcare** applications, **fully remote**: the **Galien** CRM for Key Account Managers, the takeover of **Boehringer**'s iSale CRM, the **Tabac Info Service** platform for France's national quitline agents and specialists, the rewrite of the **specialists' billing** tool and its **Power BI reporting**. I work **side by side with business teams** every day (needs, specs, acceptance), with an offshore dev team **in English** and guarantee quality: **testing, security, CI/CD**.",
      },
      focus: ["health", "pm", "po", "client", "qa", "security", "data", "agile"],
      hot: ["pm", "po", "qa"],
      skillOrder: ["pm", "qa", "data", "devops", "stack", "ai"],
      keywords: { fr: ["Santé", "Pharma", "CRM", "KAM", "Chef de projet", "Recette", "Sécurité des données", "Power BI", "Offshore", "Conduite du changement"], en: ["Healthcare", "Pharma", "CRM", "KAM", "Project management", "UAT", "Data security", "Power BI", "Offshore", "Change management"] },
      jobTitles: {
        fr: ["Chef de projet IT santé", "Chef de projet CRM pharma", "Chef de projet e-santé", "Chef de projet digital santé", "Responsable applicatif santé", "Chef de projet SI hospitalier / santé publique"],
        en: ["Healthcare IT Project Manager", "Pharma CRM Project Manager", "Digital Health Project Manager", "Life Sciences IT PM", "Healthcare Application Manager", "Commercial Excellence / CRM Manager"],
      },
    },
    {
      slug: "cp-secteur-public",
      icon: "🏛️",
      menuLabel: { fr: "Chef de projet secteur public", en: "Public-sector PM" },
      title: { fr: "Chef de projet IT secteur public", en: "Public-Sector IT Project Manager" },
      tagline: { fr: "DILA, SIAAP, CNFPT, Tabac Info Service : je connais la maison publique et ses contraintes.", en: "Four public bodies: I know how the public sector works, and its constraints." },
      pitch: {
        fr: "J'ai travaillé pour **la DILA** (services du Premier ministre), **le SIAAP**, **le CNFPT** et aujourd'hui pour le client public de **Tabac Info Service**. Je connais le **pilotage d'éditeurs et de prestataires** (Atos, Capgemini, Atol), les **audits de sécurité**, la **MCO**, l'**open data** et les migrations d'applications critiques (Coriolis, BOAMP, BODACC). Ingénieur territorial contractuel à deux reprises, en **full remote** depuis 2020.",
        en: "I have worked for **DILA** (French Prime Minister's services), **SIAAP** (Greater Paris wastewater authority), **CNFPT** (local civil service training) and now for the public-sector client of France's national quitline. I know **vendor and contractor management** (Atos, Capgemini, Atol), **security audits**, run & maintenance, **open data** and migrations of critical applications. **Fully remote** since 2020.",
      },
      focus: ["public", "pm", "security", "legacy", "qa", "devops", "po", "client"],
      hot: ["pm", "security", "qa"],
      skillOrder: ["pm", "qa", "devops", "data", "stack", "ai"],
      keywords: { fr: ["Secteur public", "Administration", "Pilotage prestataires", "Marchés publics", "MCO", "Sécurité / audits", "Open data", "Migration", "GitLab", "Conduite du changement"], en: ["Public sector", "Government", "Vendor management", "Public procurement", "Run & maintenance", "Security audits", "Open data", "Migration", "GitLab", "Change management"] },
      jobTitles: {
        fr: ["Chef de projet SI (fonction publique)", "Chef de projet informatique territorial", "Ingénieur territorial SI", "Chef de projet numérique public", "Chef de projet applicatif administration", "Consultant secteur public (ESN)"],
        en: ["Public Sector IT Project Manager", "GovTech Project Manager", "Government IT Delivery Manager", "Public Sector Consultant", "Digital Government PM"],
      },
    },
    {
      slug: "solutions-engineer",
      icon: "🤝",
      menuLabel: { fr: "Solutions Engineer / TAM", en: "Solutions Engineer / TAM" },
      title: { fr: "Solutions Engineer / Technical Account Manager", en: "Solutions Engineer / Technical Account Manager" },
      tagline: { fr: "Je parle au client comme au dev, en français comme en anglais.", en: "I talk to clients and developers alike, in French and in English." },
      pitch: {
        fr: "Près de 20 ans de technique (PHP, Symfony, SQL, CI/CD) et un vrai goût pour **l'accompagnement** : j'aide les équipes métier à formuler leur besoin, je **conduis le changement** et je forme les utilisateurs (Git / GitLab, jusqu'aux comptables), j'organise les **recettes** et je fais le lien **en anglais** avec les équipes de dev. Je sais **expliquer simplement** une base technique, par exemple avec un **reporting Power BI 100 % en français** pour un client public. Full remote depuis 2020.",
        en: "Almost 20 years of hands-on tech (PHP, Symfony, SQL, CI/CD) and a genuine taste for **helping clients**: I help business teams express their needs, **drive change** and train users (Git / GitLab, even accountants), run **acceptance testing** and act as the link, **in English**, with dev teams. I can **explain technical systems simply**, for example through **Power BI reporting fully in French** for a public-sector client. Fully remote since 2020.",
      },
      focus: ["client", "po", "doc", "qa", "data", "dev", "devops", "ai"],
      hot: ["client", "po", "doc"],
      skillOrder: ["pm", "stack", "data", "qa", "devops", "ai"],
      keywords: { fr: ["Relation client", "Avant-vente technique", "Onboarding", "Formation", "Intégration", "API", "SQL", "Anglais", "Remote", "Conduite du changement"], en: ["Customer success", "Pre-sales", "Onboarding", "Training", "Integrations", "APIs", "SQL", "Bilingual FR/EN", "Remote", "Change management"] },
      jobTitles: {
        fr: ["Solutions Engineer", "Technical Account Manager", "Ingénieur avant-vente", "Customer Success Manager technique", "Consultant intégration", "Ingénieur support N3"],
        en: ["Solutions Engineer", "Technical Account Manager", "Sales Engineer", "Technical Customer Success Manager", "Implementation Consultant", "Integration Engineer"],
      },
    },
  ],
};
