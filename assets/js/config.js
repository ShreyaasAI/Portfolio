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
			label: "ai & agents",
			icon: "bx-brain",
			headline: "I build agents that plan, call tools and answer.",
			core: [
				{ label: "LangChain", logo: icon("langchain") },
				{ label: "LangGraph", logo: icon("langgraph") },
				{ label: "LangSmith", icon: "bx-search-alt" },
				{ label: "Claude Code", logo: icon("claude") },
			],
			familiar: [
				{ label: "Qdrant", logo: icon("qdrant") },
				{ label: "Hugging Face", logo: icon("huggingface") },
				{ label: "Guardrails AI", icon: "bx-shield-quarter" },
				{ label: "Hermes", icon: "bx-bot" },
				{ label: "OpenClaw", icon: "bx-bot" },
			],
		},
		{
			label: "data & ml",
			icon: "bx-data",
			headline: "I turn raw data into charts and predictions.",
			core: [
				{ label: "Python", logo: icon("python") },
				{ label: "SQL", icon: "bx-data" },
				{ label: "Pandas", logo: icon("pandas") },
				{ label: "NumPy", logo: icon("numpy") },
				{ label: "scikit-learn", logo: icon("scikitlearn") },
			],
			familiar: [
				{ label: "Matplotlib", icon: "bx-bar-chart-alt-2" },
				{ label: "PyTorch", logo: icon("pytorch") },
				{ label: "TensorFlow", logo: icon("tensorflow") },
				{ label: "XGBoost", icon: "bx-trending-up" },
			],
		},
		{
			label: "automation & infra",
			icon: "bx-server",
			headline: "I automate the work and ship the services behind it.",
			core: [
				{ label: "n8n", logo: icon("n8n") },
				{ label: "FastAPI", logo: icon("fastapi") },
				{ label: "PostgreSQL", logo: icon("postgresql") },
				{ label: "Docker", logo: icon("docker") },
			],
			familiar: [
				{ label: "AWS", logo: "https://unpkg.com/boxicons@2.1.4/svg/logos/bxl-aws.svg" },
				{ label: "Kubernetes", logo: icon("kubernetes") },
				{ label: "Jenkins", logo: icon("jenkins") },
				{ label: "Grafana", logo: icon("grafana") },
			],
		},
		{
			label: "frontend",
			icon: "bx-layout",
			headline: "I put a clean interface on top.",
			core: [
				{ label: "Git", logo: icon("git") },
				{ label: "React", logo: icon("react") },
				{ label: "Node.js", logo: icon("nodedotjs") },
			],
			familiar: [
				{ label: "TypeScript", logo: icon("typescript") },
				{ label: "Streamlit", logo: icon("streamlit") },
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
			dates: "2022 - 2026",
			school: "Bharati Vidyapeeth College of Engineering",
			logo: "", // optional image url
			location: "Pune, India",
			degree: "B.Tech, Artificial Intelligence & Machine Learning",
			notes: ["CGPA: 7.8"],
		},
	],

	/* ---------- experience (tabs on the left, details on the right) ----------
	 * Empty = section hidden. Shape:
	 * { id, company, tabRole, title, dates, metrics: [..], bullets: [..], back?: { metrics, bullets } }
	 */
	experience: [
		{
			id: "codsoft",
			company: "Codsoft",
			tabRole: "data science",
			title: "Data Scientist Intern",
			dates: "Aug 2026 ~ Oct 2026",
			metrics: ["F1 +70%", "Latency -50%", "XGBoost"],
			bullets: [
				"Translated client business requirements into machine learning solutions; boosted F1 by 70% and cut latency by 50%.",
				"Tested regression models across multiple algorithms and boosting techniques (XGBoost) and evaluated the metrics.",
				"Gave technical demos and wrote documentation; used Git/GitHub and followed data confidentiality and access controls.",
			],
		},
		{
			id: "elewayte",
			company: "Elewayte",
			tabRole: "generative ai",
			title: "Generative AI Intern",
			dates: "Jun 2025 ~ Aug 2025",
			metrics: ["LLM PoCs", "REST APIs", "Prompt engineering"],
			bullets: [
				"Developed LLM-based PoCs in Python and integrated them into web services via REST APIs alongside senior engineers.",
				"Applied prompt engineering to improve responses; prepared solution documentation and PoC handovers.",
			],
		},
	],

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
			image: "assets/img/projects/return-desk.png",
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
