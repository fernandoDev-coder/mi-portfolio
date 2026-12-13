import { profile, languagePath } from '../data/profile.js'
import { copy } from '../i18n/copy.js'
import { projects } from '../data/projects.js'
export function structuredData(language) {
  const url = profile.url + languagePath(language)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', '@id': `${profile.url}/#person`, name: profile.name,
        url: profile.url, image: profile.url + profile.image,
        jobTitle: 'Software Developer', description: copy[language].description,
        homeLocation: { '@type': 'Place', name: 'Málaga, España' },
        worksFor: { '@type': 'Organization', name: 'Proceed Group' },
        knowsAbout: ['SAP HANA', 'SAP XSA', 'SQLScript', 'Python', 'Backend development', 'Data modelling', 'Web development', 'Automation'],
        knowsLanguage: ['es', 'en'], sameAs: [profile.github],
      },
      {
        '@type': 'ProfilePage', '@id': `${url}#profile`, url,
        name: copy[language].title, inLanguage: language,
        mainEntity: { '@id': `${profile.url}/#person` },
        hasPart: projects.map((project) => ({
          '@type': 'CreativeWork', name: project.name,
          description: `${project[language].status}. ${project[language].solution}`,
          creator: { '@id': `${profile.url}/#person` }, url: `${url}#${project.id}`,
          ...(project.href && !project.private ? { sameAs: project.href } : {}),
        })),
      },
    ],
  }
}
