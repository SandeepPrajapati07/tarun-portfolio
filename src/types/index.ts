export interface PersonalInfo {
  name: string
  firstName: string
  pronouns: string
  title: string
  titles: string[]
  tagline: string
  subTagline: string
  about: string
  location: string
  email: string
  phone: string
  linkedin: string
  availableFor: string
  university: string
  followers: string
  connections: string
  yearsExperience: string
  profileImage: string
  resumeLink: string
}

export interface Stat {
  label: string
  value: number
  suffix: string
}

export interface SocialLink {
  platform: string
  url: string
  icon: string
}

export interface NavLink {
  label: string
  href: string
}

export interface Experience {
  id: number
  role: string
  company: string
  type: string
  location: string
  mode: string
  startDate: string
  endDate: string
  duration: string
  isCurrent: boolean
  shortDesc: string
  description: string
  responsibilities: string[]
  skills: string[]
  color: string
  accentColor: string
}

export interface CoreSkill {
  name: string
  level: number
  icon: string
}

export interface SkillsData {
  businessAnalysis: CoreSkill[]
  salesAndBD: CoreSkill[]
  toolsMethodologies: CoreSkill[]
  technical: CoreSkill[]
}

export interface SoftSkill {
  skill: string
  desc: string
}

export interface Service {
  id: number
  number: string
  title: string
  description: string
  tags: string[]
  icon: string
  highlight: string
}

export interface Domain {
  name: string
  icon: string
  projects: number
}

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  text: string
  rating: number
  avatar: string
}

export interface Highlight {
  label: string
  value: string
  desc: string
}

export interface Education {
  institution: string
  degree: string
  years: string
}
