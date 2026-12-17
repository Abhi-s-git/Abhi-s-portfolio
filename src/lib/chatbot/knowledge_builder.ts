import "server-only";

import { PROFILE } from "../../data/profile";
import { EDUCATION } from "../../data/education";
import { INTERNSHIPS } from "../../data/internships";
import { PROJECTS } from "../../data/projects";
import { SKILLS } from "../../data/skills";
import { CONTACT } from "../../data/contact";

/* ========================================
   PROFESSIONAL PROFILE
======================================== */

function buildProfileKnowledge() {
  return {
    name: CONTACT.name,

    professionalTitle: PROFILE.title,

    location: PROFILE.location,

    introduction: PROFILE.introduction,

    biography: PROFILE.biography,

    interests: PROFILE.interests.map((interest) => ({
      title: interest.title,
      description: interest.description,
    })),
  };
}

/* ========================================
   EDUCATIONAL BACKGROUND
======================================== */

function buildEducationKnowledge() {
  return EDUCATION.institutions.map((institution) => ({
    institution: institution.name,

    qualification: institution.qualification,

    specialization: institution.specialization,

    startYear: institution.startYear,

    endYear: institution.endYear,

    status: institution.status,

    location: institution.location,

    description: institution.description,

    focusAreas: institution.focusAreas,
  }));
}

/* ========================================
   PROFESSIONAL EXPERIENCE
======================================== */

function buildInternshipKnowledge() {
  return INTERNSHIPS.experiences.map((experience) => ({
    company: experience.company,

    role: experience.role,

    domain: experience.domain,

    startDate: experience.startDate,

    endDate: experience.endDate,

    duration: experience.duration,

    location: experience.location,

    workMode: experience.workMode,

    status: experience.status,

    summary: experience.summary,

    overview: experience.overview,

    highlights: experience.highlights,

    contributions: experience.contributions.map(
      (contribution) => ({
        title: contribution.title,
        description: contribution.description,
      })
    ),

    technologies: experience.technologies.map(
      (technology) => ({
        name: technology.name,
        category: technology.category,
      })
    ),

    learnings: experience.learnings,
  }));
}

/* ========================================
   PROJECT KNOWLEDGE
======================================== */

function buildProjectKnowledge() {
  return PROJECTS.items.map((project) => ({
    title: project.title,

    subtitle: project.subtitle,

    description: project.description,

    categories: project.categories,

    technologies: project.technologies,

    featured: project.featured,

    publicLink: project.externalUrl,

    linkType: project.externalType,
  }));
}

/* ========================================
   TECHNICAL SKILLS
======================================== */

function buildSkillsKnowledge() {
  return SKILLS.groups.map((group) => ({
    domain: group.title,

    technologies: group.skills.map(
      (skill) => skill.name
    ),
  }));
}

/* ========================================
   PROFESSIONAL CONTACT INFORMATION
======================================== */

function buildContactKnowledge() {
  return {
    name: CONTACT.name,

    introduction: CONTACT.introduction,

    channels: CONTACT.channels
      .filter((channel) => Boolean(channel.href))
      .map((channel) => ({
        type: channel.id,

        title: channel.title,

        value: channel.value,

        link: channel.href,
      })),
  };
}

/* ========================================
   COMPLETE PUBLIC KNOWLEDGE BASE
======================================== */

export function buildPortfolioKnowledge() {
  return {
    profile: buildProfileKnowledge(),

    education: buildEducationKnowledge(),

    professionalExperience:
      buildInternshipKnowledge(),

    projects: buildProjectKnowledge(),

    technicalSkills: buildSkillsKnowledge(),

    professionalContact:
      buildContactKnowledge(),
  };
}

/* ========================================
   KNOWLEDGE TYPE
======================================== */

export type PortfolioKnowledge = ReturnType<
  typeof buildPortfolioKnowledge
>;

/* ========================================
   SERIALIZED KNOWLEDGE FOR AI MODEL
======================================== */

export function getPortfolioKnowledgeContext(): string {
  const knowledge = buildPortfolioKnowledge();

  return JSON.stringify(knowledge);
}