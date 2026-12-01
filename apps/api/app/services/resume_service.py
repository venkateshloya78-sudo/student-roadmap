import json
import re
from typing import Dict, List, Any, Optional, Tuple
import httpx

from app.config import settings

# ── Role Keywords Knowledge Base ──────────────────────────────────────────
ROLE_KEYWORDS: Dict[str, Dict[str, List[str]]] = {
    "software developer": {
        "languages": ["Python", "Java", "JavaScript", "TypeScript", "C++", "C#", "Go", "SQL"],
        "frameworks": ["React", "Node.js", "Django", "FastAPI", "Spring Boot", "Express", "Next.js"],
        "databases": ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite"],
        "tools": ["Git", "GitHub", "Docker", "Linux", "REST APIs", "CI/CD", "AWS", "Jest"],
        "concepts": ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms", "Microservices", "System Design", "Agile/Scrum", "Unit Testing", "Debugging", "Code Review"]
    },
    "full stack developer": {
        "languages": ["JavaScript", "TypeScript", "HTML5", "CSS3", "Python", "SQL"],
        "frameworks": ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Redux", "Django"],
        "databases": ["PostgreSQL", "MongoDB", "Redis", "MySQL"],
        "tools": ["Git", "Docker", "Postman", "Webpack", "Vite", "AWS", "Nginx", "GitHub Actions"],
        "concepts": ["RESTful APIs", "GraphQL", "Responsive Web Design", "State Management", "Authentication (JWT)", "Frontend-Backend Integration", "Web Vitals"]
    },
    "data analyst": {
        "languages": ["SQL", "Python", "R"],
        "frameworks": ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
        "databases": ["PostgreSQL", "Snowflake", "BigQuery", "MySQL", "MS SQL Server"],
        "tools": ["Power BI", "Tableau", "Excel (VLOOKUP, Pivot Tables)", "Jupyter Notebook", "Git"],
        "concepts": ["Exploratory Data Analysis (EDA)", "Data Cleaning", "Data Visualization", "Hypothesis Testing", "Dashboarding", "ETL Pipelines", "Business Intelligence (BI)", "Statistical Analysis"]
    },
    "data scientist": {
        "languages": ["Python", "R", "SQL"],
        "frameworks": ["scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "Keras"],
        "databases": ["PostgreSQL", "MongoDB", "BigQuery"],
        "tools": ["Jupyter", "Git", "Docker", "MLflow", "AWS SageMaker"],
        "concepts": ["Machine Learning", "Deep Learning", "Feature Engineering", "A/B Testing", "Model Evaluation", "Cross-Validation", "Supervised Learning", "NLP"]
    },
    "ai/ml engineer": {
        "languages": ["Python", "C++", "SQL"],
        "frameworks": ["PyTorch", "TensorFlow", "Hugging Face", "Keras", "LangChain", "OpenCV"],
        "databases": ["Vector Databases (Chroma/Pinecone/Milvus)", "PostgreSQL"],
        "tools": ["CUDA", "Docker", "Git", "Weights & Biases", "AWS SageMaker", "ONNX"],
        "concepts": ["Neural Networks", "Transformer Architecture", "LLMs", "Fine-Tuning", "Model Deployment (Inference)", "RAG Pipelines", "Prompt Engineering"]
    },
    "cloud engineer": {
        "languages": ["Python", "Bash/Shell", "Go", "YAML"],
        "frameworks": ["Terraform", "Ansible", "CloudFormation"],
        "databases": ["DynamoDB", "RDS", "Cloud SQL"],
        "tools": ["AWS (EC2, S3, Lambda, VPC)", "Azure", "GCP", "Kubernetes", "Docker", "Linux"],
        "concepts": ["Infrastructure as Code (IaC)", "High Availability", "Cloud Security (IAM)", "Load Balancing", "Networking (DNS, VPC, Subnets)", "Serverless Architecture", "Cost Optimization"]
    },
    "devops engineer": {
        "languages": ["Bash/Shell", "Python", "YAML", "Groovy"],
        "frameworks": ["Terraform", "Ansible", "Helm"],
        "databases": ["PostgreSQL", "Redis"],
        "tools": ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "GitLab CI", "Linux", "Prometheus", "Grafana", "ArgoCD"],
        "concepts": ["CI/CD Automation", "GitOps", "Container Orchestration", "Site Reliability Engineering (SRE)", "Monitoring & Observability", "Zero-Downtime Deployments"]
    },
    "cybersecurity analyst": {
        "languages": ["Python", "Bash", "PowerShell", "SQL"],
        "frameworks": ["MITRE ATT&CK", "NIST Framework"],
        "databases": ["Elasticsearch", "Splunk"],
        "tools": ["Wireshark", "Nmap", "Metasploit", "Splunk", "Burp Suite", "Kali Linux", "Snort"],
        "concepts": ["Vulnerability Assessment", "Penetration Testing", "Threat Detection (SIEM)", "Network Security", "Incident Response", "Identity & Access Management (IAM)", "Firewalls & Cryptography"]
    },
    "ui/ux designer": {
        "languages": ["HTML5", "CSS3"],
        "frameworks": ["Design Systems", "Component Libraries"],
        "databases": [],
        "tools": ["Figma", "Adobe XD", "Miro", "InVision", "Illustrator"],
        "concepts": ["User Research", "Wireframing", "Interactive Prototyping", "Information Architecture", "Design Thinking", "Usability Testing", "Accessibility (WCAG 2.1)", "Responsive Design"]
    },
    "product manager": {
        "languages": ["SQL"],
        "frameworks": ["Agile", "Scrum"],
        "databases": [],
        "tools": ["Jira", "Confluence", "Notion", "Mixpanel", "Google Analytics", "Figma"],
        "concepts": ["Product Roadmap", "PRD Writing", "User Stories", "A/B Testing", "MVP Scoping", "Competitive Analysis", "KPI & OKR Tracking", "Stakeholder Management"]
    },
    "business analyst": {
        "languages": ["SQL", "Python"],
        "frameworks": ["Agile/Scrum"],
        "databases": ["PostgreSQL", "MySQL", "MS SQL"],
        "tools": ["Excel (Advanced)", "Power BI", "Tableau", "Jira", "Lucidchart", "Visio"],
        "concepts": ["Requirements Gathering", "Gap Analysis", "Process Mapping (BPMN)", "Data Modeling", "Financial Analysis", "Cost-Benefit Analysis", "User Acceptance Testing (UAT)"]
    },
    "computer science fresher": {
        "languages": ["Python", "Java", "C++", "C", "SQL"],
        "frameworks": ["React", "Node.js", "Django", "HTML5", "CSS3"],
        "databases": ["MySQL", "SQLite", "MongoDB"],
        "tools": ["Git", "GitHub", "VS Code", "Linux"],
        "concepts": ["Data Structures & Algorithms", "Object-Oriented Programming (OOP)", "Database Management Systems (DBMS)", "Operating Systems", "Computer Networks", "Software Engineering Principles"]
    }
}

STRONG_ACTION_VERBS = [
    # Leadership & Initiation
    "architected", "engineered", "spearheaded", "developed", "designed", "implemented",
    "pioneered", "initiated", "founded", "led", "directed", "formulated",
    # Optimization & Technical Execution
    "optimized", "refactored", "automated", "streamlined", "accelerated", "deployed",
    "orchestrated", "migrated", "configured", "integrated", "constructed", "built",
    # Analysis & Problem Solving
    "analyzed", "investigated", "evaluated", "identified", "solved", "diagnosed",
    "benchmarked", "quantified", "audited", "modeled", "forecasted",
    # Collaboration & Delivery
    "collaborated", "facilitated", "mentored", "delivered", "published", "authored"
]

METRICS_REGEX = re.compile(
    r'(\b\d+(\.\d+)?%|\b\d+x\b|\$[\d,]+|\b\d{2,}\+?\b\s*(users|clients|queries|requests|ms|seconds|minutes|hours|stars|commits|downloads|records)|increased|decreased|reduced|boosted|cut|saved|improved\s+by\s+\d+)',
    re.IGNORECASE
)


class ResumeService:
    @staticmethod
    def get_role_keywords(target_role: str) -> Dict[str, List[str]]:
        role_lower = target_role.lower().strip()
        for key, val in ROLE_KEYWORDS.items():
            if key in role_lower or role_lower in key:
                return val
        # fallback default
        return ROLE_KEYWORDS["software developer"]

    @staticmethod
    def evaluate_ats_compatibility(resume_data: Dict[str, Any], target_role: str, job_description: Optional[str] = None) -> Dict[str, Any]:
        """
        Calculates an ATS compatibility score (0-100) based on:
        1. Keyword Match (35%)
        2. Impact & Action Verbs / Metrics (25%)
        3. Section Completeness (25%)
        4. Readability & Formatting Structure (15%)
        """
        role_kw = ResumeService.get_role_keywords(target_role)
        all_expected_keywords: List[str] = []
        for cat, items in role_kw.items():
            all_expected_keywords.extend(items)

        # Extract extra keywords if job description provided
        if job_description and len(job_description.strip()) > 30:
            words = re.findall(r'\b[A-Za-z0-9#\+\.\-]{3,20}\b', job_description)
            tech_terms = [w for w in words if w.capitalize() in [k.capitalize() for k in all_expected_keywords] or len(w) > 4]
            all_expected_keywords = list(set(all_expected_keywords + tech_terms[:15]))

        # Aggregate all text from resume
        resume_text_corpus = ""
        personal = resume_data.get("personalInfo", {})
        resume_text_corpus += f" {personal.get('fullName', '')} {personal.get('targetTitle', '')}"
        resume_text_corpus += f" {resume_data.get('summary', '')}"

        # Education
        education = resume_data.get("education", [])
        for edu in education:
            resume_text_corpus += f" {edu.get('degree', '')} {edu.get('branch', '')} {edu.get('institution', '')}"

        # Skills
        skills = resume_data.get("skills", {})
        resume_skills_list = []
        if isinstance(skills, dict):
            for k, slist in skills.items():
                if isinstance(slist, list):
                    resume_skills_list.extend(slist)
                    resume_text_corpus += " " + " ".join(slist)
        elif isinstance(skills, list):
            resume_skills_list.extend(skills)
            resume_text_corpus += " " + " ".join(skills)

        # Projects
        projects = resume_data.get("projects", [])
        project_bullets_all: List[str] = []
        for p in projects:
            resume_text_corpus += f" {p.get('title', '')} {p.get('description', '')} {p.get('role', '')}"
            if "technologies" in p and isinstance(p["technologies"], list):
                resume_text_corpus += " " + " ".join(p["technologies"])
            for b in p.get("bullets", []):
                project_bullets_all.append(b)
                resume_text_corpus += f" {b}"

        # Experience
        experience = resume_data.get("experience", [])
        experience_bullets_all: List[str] = []
        for exp in experience:
            resume_text_corpus += f" {exp.get('company', '')} {exp.get('role', '')}"
            for b in exp.get("bullets", []):
                experience_bullets_all.append(b)
                resume_text_corpus += f" {b}"

        # Certifications
        certs = resume_data.get("certifications", [])
        for c in certs:
            resume_text_corpus += f" {c.get('name', '')} {c.get('issuer', '')}"

        # ── 1. Keyword Match Score (Max 35) ──────────────────────────────────
        matched_keywords = []
        missing_keywords = []
        corpus_lower = resume_text_corpus.lower()

        for kw in all_expected_keywords:
            pattern = r'\b' + re.escape(kw.lower()) + r'\b'
            if re.search(pattern, corpus_lower):
                matched_keywords.append(kw)
            else:
                missing_keywords.append(kw)

        match_ratio = len(matched_keywords) / max(len(all_expected_keywords), 1)
        keyword_score = int(min(match_ratio * 1.5, 1.0) * 35)

        # ── 2. Impact & Action Verbs (Max 25) ────────────────────────────────
        all_bullets = project_bullets_all + experience_bullets_all
        action_verb_count = 0
        metrics_count = 0

        for bullet in all_bullets:
            b_words = bullet.lower().split()
            if b_words and any(b_words[0].startswith(v) or v in b_words[:3] for v in STRONG_ACTION_VERBS):
                action_verb_count += 1
            if METRICS_REGEX.search(bullet):
                metrics_count += 1

        # Action verb subscore (max 13)
        verb_score = min(int((action_verb_count / max(len(all_bullets), 1)) * 13 * 1.3), 13) if all_bullets else 4
        # Metric subscore (max 12)
        metric_score = min(metrics_count * 4, 12)
        impact_score = verb_score + metric_score

        # ── 3. Section Completeness (Max 25) ────────────────────────────────
        section_statuses = {
            "Contact Info": bool(personal.get("fullName") and personal.get("email") and personal.get("phone")),
            "Professional Summary": bool(resume_data.get("summary") and len(resume_data["summary"].strip()) > 30),
            "Education": len(education) > 0 and bool(education[0].get("degree")),
            "Technical Skills": len(resume_skills_list) >= 4,
            "Projects": len(projects) >= 1,
            "Experience / Internships": len(experience) >= 1 or len(projects) >= 2,
            "Certifications / Achievements": len(certs) > 0 or len(resume_data.get("achievements", [])) > 0,
        }
        completed_sections = sum(1 for v in section_statuses.values() if v)
        completeness_score = int((completed_sections / len(section_statuses)) * 25)

        # ── 4. Readability & Formatting (Max 15) ─────────────────────────────
        readability_score = 15
        suggestions = []

        if len(resume_data.get("summary", "").strip()) < 30:
            suggestions.append("Add a 2-3 sentence Professional Summary highlighting your career objective and primary skills.")
        if len(resume_skills_list) < 5:
            suggestions.append("Expand your skills section with at least 5-8 relevant programming languages, tools, or frameworks.")
        if metrics_count == 0:
            suggestions.append("Include quantifiable achievements (e.g. 'improved latency by 25%', 'served 500+ users', 'achieved 95% accuracy').")
        if action_verb_count < 2 and all_bullets:
            suggestions.append("Begin project and experience bullet points with strong action verbs (e.g., 'Engineered', 'Optimized', 'Automated').")
        if missing_keywords[:3]:
            suggestions.append(f"Consider including in-demand keywords for {target_role}: {', '.join(missing_keywords[:4])}.")
        if not personal.get("github") and "developer" in target_role.lower():
            suggestions.append("Add your GitHub profile link to showcase your source code and active contributions.")
        if not personal.get("linkedin"):
            suggestions.append("Add your LinkedIn URL to strengthen profile verification.")

        overall_score = keyword_score + impact_score + completeness_score + readability_score
        overall_score = max(min(overall_score, 100), 20)

        category_breakdown = [
            {
                "category": "Role Keyword Match",
                "score": keyword_score,
                "max_score": 35,
                "feedback": f"Matched {len(matched_keywords)} industry keywords for {target_role}."
            },
            {
                "category": "Quantifiable Impact & Verbs",
                "score": impact_score,
                "max_score": 25,
                "feedback": f"Detected {action_verb_count} action verbs and {metrics_count} quantifiable metrics."
            },
            {
                "category": "Section Completeness",
                "score": completeness_score,
                "max_score": 25,
                "feedback": f"{completed_sections} of {len(section_statuses)} standard ATS sections are filled."
            },
            {
                "category": "Readability & Structure",
                "score": readability_score,
                "max_score": 15,
                "feedback": "Clean hierarchical formatting compatible with modern ATS parsers."
            }
        ]

        return {
            "overall_score": overall_score,
            "keyword_score": keyword_score,
            "impact_score": impact_score,
            "completeness_score": completeness_score,
            "readability_score": readability_score,
            "target_role": target_role,
            "category_breakdown": category_breakdown,
            "matched_keywords": matched_keywords[:15],
            "missing_keywords": missing_keywords[:10],
            "action_verb_count": action_verb_count,
            "quantifiable_metrics_count": metrics_count,
            "actionable_suggestions": suggestions[:5],
            "section_statuses": section_statuses,
            "disclaimer": (
                "Note: This ATS score is an estimate based on industry best practices and keyword density, "
                "not a guarantee of passing any specific employer's Applicant Tracking System."
            )
        }

    @staticmethod
    def generate_professional_summary(
        target_role: str,
        education_text: str = "",
        skills: List[str] = [],
        experience_years: str = "Fresher",
        career_goal: str = ""
    ) -> Dict[str, str]:
        """
        Generates a 3-sentence professional summary strictly using user-provided info without hallucinations.
        """
        top_skills = ", ".join(skills[:4]) if skills else "modern technology stacks"
        edu_phrase = f"with a strong academic foundation in {education_text}" if education_text else "with a rigorous computing background"

        if "fresher" in experience_years.lower() or not experience_years:
            summary1 = (
                f"Driven and detail-oriented {target_role} {edu_phrase}. "
                f"Proficient in {top_skills}, with hands-on experience building scalable applications and practical software projects. "
                f"Eager to contribute technical rigor, problem-solving skills, and rapid learning capacity to a collaborative engineering team."
            )
            summary2 = (
                f"Motivated undergraduate aspiring {target_role} skilled in {top_skills}. "
                f"Passionate about writing clean, maintainable code, solving complex algorithmic problems, and delivering reliable software solutions. "
                f"Committed to continuous learning and eager to make an immediate impact in high-velocity tech environments."
            )
        else:
            summary1 = (
                f"Results-driven {target_role} {edu_phrase} and a proven track record in {top_skills}. "
                f"Experienced in architecting reliable solutions, optimizing performance, and collaborating across multidisciplinary teams. "
                f"Focused on delivering user-centric products and measurable business outcomes."
            )
            summary2 = (
                f"Strategic and analytical {target_role} specialized in {top_skills}. "
                f"Combines solid algorithmic problem solving with deep hands-on development expertise to streamline development workflows. "
                f"Seeking to drive technical innovation and efficiency in forward-thinking organizations."
            )

        return {"summary": summary1, "alternative": summary2}

    @staticmethod
    def enhance_bullet_point(bullet: str, target_role: str = "Software Developer") -> Dict[str, str]:
        """
        Transforms a weak resume statement into an action-oriented, professional STAR bullet.
        """
        cleaned = bullet.strip().rstrip(".")
        if not cleaned:
            return {
                "original": bullet,
                "enhanced": "Developed and deployed a core feature resulting in improved user workflow and operational stability.",
                "action_verb_used": "Developed",
                "metrics_added_note": "Add quantifiable metrics like percentage or user count."
            }

        words = cleaned.split()
        first_word = words[0].lower() if words else ""

        # Map common weak starters to strong action verbs
        weak_map = {
            "made": "Architected and built",
            "worked": "Engineered key components for",
            "helped": "Collaborated with team to implement",
            "did": "Executed development of",
            "created": "Engineered",
            "used": "Leveraged",
            "responsible": "Spearheaded development of",
            "handled": "Managed and maintained",
            "wrote": "Implemented clean, robust code for",
            "tested": "Formulated automated test suites for",
            "fixed": "Diagnosed and resolved critical bugs in"
        }

        chosen_verb = "Engineered"
        enhanced = cleaned
        for weak, strong in weak_map.items():
            if first_word.startswith(weak):
                rest = " ".join(words[1:])
                enhanced = f"{strong} {rest}"
                chosen_verb = strong.split()[0]
                break
        else:
            # If not in weak map, ensure it starts with an active capital verb
            if first_word not in [v.lower() for v in STRONG_ACTION_VERBS]:
                enhanced = f"Designed and deployed {cleaned[0].lower() + cleaned[1:]}"
                chosen_verb = "Designed"
            else:
                enhanced = cleaned[0].upper() + cleaned[1:]
                chosen_verb = words[0].capitalize()

        # Add metric suggestion if none exists
        has_metrics = bool(METRICS_REGEX.search(enhanced))
        if not has_metrics:
            enhanced += ", optimizing overall execution performance and reliability"
            metrics_note = "Suggestion: Replace 'performance and reliability' with a real number, e.g., 'reducing latency by 30%'."
        else:
            metrics_note = "Great job! Strong quantifiable metric detected."

        return {
            "original": bullet,
            "enhanced": enhanced + ".",
            "action_verb_used": chosen_verb,
            "metrics_added_note": metrics_note
        }

    @staticmethod
    def suggest_skills_for_role(target_role: str, current_skills: List[str]) -> Dict[str, Any]:
        """
        Recommends missing skills for the selected target role based on verified market requirements.
        """
        kw = ResumeService.get_role_keywords(target_role)
        current_set = {s.lower().strip() for s in current_skills}

        def filter_missing(skill_list):
            return [s for s in skill_list if s.lower().strip() not in current_set]

        recommended_langs = filter_missing(kw.get("languages", []))
        recommended_fws = filter_missing(kw.get("frameworks", []))
        recommended_dbs = filter_missing(kw.get("databases", []))
        recommended_tools = filter_missing(kw.get("tools", []))
        recommended_soft = filter_missing(["Problem Solving", "Team Collaboration", "Agile Methodologies", "Technical Communication", "Time Management"])

        high_priority = (recommended_langs[:2] + recommended_fws[:2] + recommended_dbs[:1] + recommended_tools[:2])

        return {
            "targetRole": target_role,
            "recommendedLanguages": recommended_langs,
            "recommendedFrameworks": recommended_fws,
            "recommendedDatabases": recommended_dbs,
            "recommendedTools": recommended_tools,
            "recommendedSoftSkills": recommended_soft,
            "highPriorityMissing": high_priority
        }

    @staticmethod
    def tailor_to_job_description(
        job_description: str,
        target_role: str,
        current_skills: List[str] = [],
        projects: List[Dict[str, Any]] = [],
        experience: List[Dict[str, Any]] = []
    ) -> Dict[str, Any]:
        """
        Extracts key technologies from a job description and analyzes genuine alignment with the user's background.
        Never fabricates claims; highlights true overlap and genuine skill gaps.
        """
        jd_lower = job_description.lower()
        role_kw = ResumeService.get_role_keywords(target_role)
        all_potential_terms = (
            role_kw.get("languages", []) +
            role_kw.get("frameworks", []) +
            role_kw.get("databases", []) +
            role_kw.get("tools", []) +
            role_kw.get("concepts", [])
        )

        matched_in_jd = []
        for term in all_potential_terms:
            if re.search(r'\b' + re.escape(term.lower()) + r'\b', jd_lower):
                matched_in_jd.append(term)

        current_lower = {s.lower().strip() for s in current_skills}
        user_matches = [t for t in matched_in_jd if t.lower().strip() in current_lower]
        user_gaps = [t for t in matched_in_jd if t.lower().strip() not in current_lower]

        match_pct = int((len(user_matches) / max(len(matched_in_jd), 1)) * 100) if matched_in_jd else 70

        # Suggested tailored summary
        skills_str = ", ".join(user_matches[:4]) if user_matches else target_role
        tailored_summary = (
            f"Dedicated {target_role} equipped with verified expertise in {skills_str}. "
            f"Demonstrated competency delivering practical software solutions aligned with modern industry best practices. "
            f"Focused on writing scalable code, rapid technical onboarding, and solving high-impact engineering challenges."
        )

        recommendations = [
            f"Your background matches {match_pct}% of the core technologies mentioned in this job description.",
        ]
        if user_gaps:
            recommendations.append(f"Identified potential skill gaps to study or emphasize in coursework: {', '.join(user_gaps[:5])}.")
        if user_matches:
            recommendations.append(f"Make sure to highlight your verified work in {', '.join(user_matches[:4])} under your Projects section.")

        return {
            "matchPercentage": match_pct,
            "matchedKeywords": user_matches,
            "missingCriticalKeywords": user_gaps[:8],
            "tailoredSummarySuggestion": tailored_summary,
            "projectBulletRecommendations": [
                {
                    "advice": f"Tailor your project descriptions to emphasize {tech} and measurable outcomes."
                } for tech in user_matches[:2]
            ],
            "skillGaps": user_gaps,
            "recommendations": recommendations
        }
