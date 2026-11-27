import darkArrow from './figma/dark/arrow.svg';
import darkDivider from './figma/dark/divider.svg';
import darkGithub from './figma/dark/github.svg';
import darkGithubBtn from './figma/dark/github-btn.svg';
import darkLink from './figma/dark/link.svg';
import darkLinkedin from './figma/dark/linkedin.svg';
import darkMail from './figma/dark/mail.svg';
import darkResume from './figma/dark/resume.svg';
import darkSun from './figma/dark/sun.svg';

import lightArrow from './figma/light/arrow.svg';
import lightDivider from './figma/light/divider.svg';
import lightGithub from './figma/light/github.svg';
import lightLink from './figma/light/link.svg';
import lightLinkedin from './figma/light/linkedin.svg';
import lightMail from './figma/light/mail.svg';
import lightMoon from './figma/light/moon.svg';
import lightResume from './figma/light/resume.svg';

import type { ThemeMode } from '../types/portfolio';

export function getFigmaIcons(theme: ThemeMode) {
  if (theme === 'light') {
    return {
      arrow: lightArrow,
      divider: lightDivider,
      github: lightGithub,
      githubBtn: lightGithub,
      link: lightLink,
      linkedin: lightLinkedin,
      mail: lightMail,
      resume: lightResume,
      themeToggle: lightMoon,
    };
  }
  return {
    arrow: darkArrow,
    divider: darkDivider,
    github: darkGithub,
    githubBtn: darkGithubBtn,
    link: darkLink,
    linkedin: darkLinkedin,
    mail: darkMail,
    resume: darkResume,
    themeToggle: darkSun,
  };
}
