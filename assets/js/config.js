/*
 * SITE CONFIG — the only file you need to edit to personalise the portfolio.
 *
 * Every value in ALL_CAPS between square brackets is a placeholder.
 * main.js reads this object and fills the page:
 *   - single values go into elements marked  data-bind="path.to.value"
 *   - lists (stack, experience, education, projects, ...) are rendered into
 *     their containers by the render* functions in main.js.
 *
 * Leave a list empty ([]) to hide that section.
 */
const icon = (slug) => `https://cdn.jsdelivr.net/npm/simple-icons@16.35.0/icons/${slug}.svg`;

window.SITE = {
	/* ---------- identity ---------- */
	name: "Shreyas More",
	shortName: "Shreyas",
	handle: "shreyas", // used for the footer signature
	role: "an AI engineer",
	tagline: "I build automations, turn data into charts and shape models into predictions",
	footerRole: "AI Engineer",
	email: "bettercallshreyas@gmail.com",
	resumeUrl: "assets/pdf/resume.pdf",
	portrait: "assets/img/portrait.jpg",
	portraitAlt: "Shreyas More holding a branch of red gulmohar flowers",

	/* ---------- links ---------- */
	links: {
		github: "https://github.com/ShreyaasAI",
		linkedin: "https://www.linkedin.com/in/shreyas-more-7465b941a/",
	},
	githubUsername: "ShreyaasAI",

	/* ---------- hero ---------- */
	heroTags: ["AI Engineer", "Automation", "Data Analysis", "Machine Learning", "AI & ML grad '26"],

	/* ---------- about (one string per paragraph) ---------- */
	about: [
		"I'm Shreyas, an AI engineer. I graduated in 2026 with a degree in Artificial Intelligence & Machine Learning.",
		"I love building automations: pipelines and agents that take repetitive work off people's plates.",
		"I love data analysis, turning raw data into insight and that insight into clear, beautiful charts.",
		"And I love machine learning: shaping models into predictions that actually mean something.",
	],

	/* ---------- skills ("what I use") ----------
	 * icon: a Boxicons class (https://boxicons.com)
	 * chips: { label, logo? } — logo is an SVG url, e.g. icon("python") from simple-icons,
	 *   or { label, icon: "bx-..." } for a boxicon.
	 */
	stack: [
		{
			label: "AI & Agents",
			icon: "bx-brain",
			headline: "LLM apps and agent workflows",
			core: [
				{ label: "LangChain", logo: icon("langchain") },
				{ label: "LangGraph", logo: icon("langgraph") },
				{ label: "LangSmith" },
				{ label: "Claude Code", logo: icon("claude") },
				{ label: "Hermes" },
				{ label: "OpenClaw" },
			],
		},
		{
			label: "Data & ML",
			icon: "bx-line-chart",
			headline: "From raw data to charts and predictions",
			core: [
				{ label: "Python", logo: icon("python") },
				{ label: "Pandas", logo: icon("pandas") },
				{ label: "NumPy", logo: icon("numpy") },
				{ label: "Matplotlib", icon: "bx-bar-chart-alt-2" },
				{ label: "scikit-learn", logo: icon("scikitlearn") },
			],
		},
		{
			label: "Data & Automation",
			icon: "bx-data",
			headline: "Databases and the automations around them",
			core: [
				{ label: "SQL", icon: "bx-data" },
				{ label: "PostgreSQL", logo: icon("postgresql") },
				{ label: "n8n", logo: icon("n8n") },
			],
		},
		{
			label: "Cloud & Web",
			icon: "bx-server",
			headline: "Shipping it: containers, cloud and a UI",
			core: [
				{ label: "AWS", icon: "bxl-aws" },
				{ label: "Docker", logo: icon("docker") },
				{ label: "Kubernetes", logo: icon("kubernetes") },
				{ label: "TypeScript", logo: icon("typescript") },
				{ label: "React", logo: icon("react") },
				{ label: "Node.js", logo: icon("nodedotjs") },
			],
		},
	],

	/* ---------- workflow / process section ---------- */
	process: {
		title: ["how I turn data into", "automations"], // second part is the emphasised word
		sideNote: "from raw data<br>to working automation",
		lead: "Most of what I build follows the same path: get the data, understand it, model it, then automate it so it keeps running without me.",
		steps: [
			{ name: "Collect", text: "Pull and clean the data with SQL, PostgreSQL and Pandas." },
			{ name: "Analyse", text: "Explore it with NumPy and Pandas, and turn the findings into clear Matplotlib charts." },
			{ name: "Model", text: "Train and compare scikit-learn models until the predictions mean something." },
			{ name: "Automate", text: "Wire it into n8n flows or LangGraph agents, package it with Docker and ship it." },
		],
		tools: [
			{ label: "n8n", logo: icon("n8n") },
			{ label: "LangGraph", logo: icon("langgraph") },
			{ label: "Claude Code", logo: icon("claude") },
			{ label: "Docker", logo: icon("docker") },
		],
	},

	/* ---------- education timeline ---------- */
	education: [
		{
			dates: "[START_YEAR] - 2026",
			school: "[INSTITUTION]",
			logo: "", // optional image url
			location: "[CITY, COUNTRY]",
			degree: "[DEGREE] in Artificial Intelligence & Machine Learning",
			notes: ["Graduated 2026"],
		},
	],

	/* ---------- experience (tabs on the left, details on the right) ----------
	 * Empty = section hidden. Shape:
	 * { id, company, tabRole, title, dates, metrics: [..], bullets: [..], back?: { metrics, bullets } }
	 */
	experience: [],

	/* ---------- "what I'm building now" feature card ----------
	 * Set to null to hide the section.
	 */
	building: {
		name: "Arbiter",
		status: "latest build",
		pitch: "Don't trust one model's answer. Arbiter sends an LLM answer to accuracy, logic and completeness critics running in parallel on different models, then an adjudicator settles their disagreements into one confidence-scored verdict.",
		image: "assets/img/projects/arbiter.png",
		imageAlt: "Arbiter landing page",
		notes: [],
		tech: ["LangGraph", "FastAPI", "Next.js", "Docker"],
		liveUrl: "https://arbiter-api-rho.vercel.app/",
		liveLabel: "Try Arbiter",
		sourceUrl: "https://github.com/ShreyaasAI/Arbiter",
	},

	/* ---------- projects grid ("things I've built") ----------
	 * { title, tag, year, image, images?: [..], url, github?, description, tech: "A, B, C" }
	 */
	projects: [
		{
			title: "Fixable",
			tag: "AI agent",
			year: "2026",
			image: "assets/img/projects/fixable.png",
			url: "https://fixable-code.vercel.app/",
			github: "https://github.com/ShreyaasAI/Fixable",
			description: "Red test in, green PR out. Point Fixable at a failing test in your GitHub repo: an agent works on a copy in a sandbox, shows every step, asks before anything risky, and opens a pull request with the passing run attached.",
			tech: "Python, FastAPI, PostgreSQL, Supabase, Docker, React, TypeScript",
		},
		{
			title: "Arbiter",
			tag: "LLM evaluation",
			year: "2026",
			image: "assets/img/projects/arbiter.png",
			url: "https://arbiter-api-rho.vercel.app/",
			github: "https://github.com/ShreyaasAI/Arbiter",
			description: "Puts an LLM answer on trial: three critic models check accuracy, logic and completeness in parallel, and an adjudicator plus a Bayesian model return one confidence-scored verdict with quoted callouts.",
			tech: "Python, LangGraph, FastAPI, Next.js, TypeScript, Docker",
		},
		{
			title: "Return Desk",
			tag: "Vision + ML",
			year: "2026",
			image: "assets/img/project-placeholder.svg",
			url: "https://return-desk.streamlit.app",
			github: "https://github.com/ShreyaasAI/VLM-return-tracker",
			description: "AI returns dashboard for clothing stores. A vision-language model reads each return photo to identify the product and defect, a scikit-learn risk model and hard rules flag risky cases, and an LLM routes each one to a human or handles it automatically.",
			tech: "Python, Qwen-VL, scikit-learn, FastAPI, PostgreSQL, Streamlit",
		},
	],

	/* ---------- archive.html table ----------
	 * { year, title, madeAt, tech: [..], url }
	 */
	archive: [
		{ year: "2026", title: "Arbiter", madeAt: "Personal", tech: ["LangGraph", "FastAPI", "Next.js"], url: "https://arbiter-api-rho.vercel.app/" },
		{ year: "2026", title: "Fixable", madeAt: "Personal", tech: ["FastAPI", "Supabase", "React"], url: "https://fixable-code.vercel.app/" },
		{ year: "2026", title: "Return Desk", madeAt: "Personal", tech: ["Qwen-VL", "scikit-learn", "Streamlit"], url: "https://return-desk.streamlit.app" },
	],
};
