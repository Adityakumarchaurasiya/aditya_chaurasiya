import { Helmet } from 'react-helmet-async';
import { siteProfile } from '../data/profile';
import { seoRoutes } from '../data/seoRoutes';

/**
 * Per-page SEO metadata, Open Graph, Twitter/X cards, canonical URLs, and rich Schema.org JSON-LD.
 */
export default function SEO({
  title,
  description,
  keywords,
  path = '/',
  canonicalPath,
  includeOrganizationSchema = false,
}) {
  const routeMeta = seoRoutes[path] || {};
  const fullTitle =
    (path === '/' || path === '/home') && routeMeta.title
      ? routeMeta.title
      : title
      ? `${title} | ${siteProfile.name} (${siteProfile.fullName})`
      : `${siteProfile.name} | Full-Stack Web & AI Developer`;

  const metaDescription =
    description || routeMeta.description || siteProfile.supportingStatement;
  const metaKeywords =
    keywords ||
    routeMeta.keywords ||
    'Aditya Kumar, Aditya Kumar Chaurasiya, React.js Developer, Frontend Developer, Backend Developer, Full-Stack Web Developer, AI Developer, AI Agent Developer, Founder of Ranto AI';

  const baseUrl = siteProfile.siteUrl ? siteProfile.siteUrl.replace(/\/$/, '') : '';
  const effectiveCanonicalPath = canonicalPath || routeMeta.canonicalPath || path;
  const canonicalUrl = baseUrl ? `${baseUrl}${effectiveCanonicalPath}` : null;
  const ogImage =
    siteProfile.ogImageUrl ||
    (baseUrl ? `${baseUrl}/images/resumeiq.png` : undefined);

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteProfile.fullName,
    alternateName: [siteProfile.name, 'Aditya Kumar Chaurasiya'],
    image: ogImage,
    jobTitle:
      'Full-Stack Web Developer, React.js Developer, AI Agent Developer & Founder of Ranto AI',
    description: metaDescription,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: siteProfile.education.institution,
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Ranto AI',
      alternateName: 'RantoAI',
      url: siteProfile.rantoAiUrl,
    },
    knowsAbout: [
      'React.js',
      'Frontend Development',
      'Backend Development',
      'Full-Stack Web Development',
      'Node.js',
      'Express.js',
      'JavaScript',
      'Python',
      'Java',
      'MongoDB',
      'MySQL',
      'Generative AI',
      'AI Agents',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'LangGraph',
    ],
    sameAs: [siteProfile.github, siteProfile.linkedin, siteProfile.rantoAiUrl],
    ...(baseUrl ? { url: baseUrl, mainEntityOfPage: canonicalUrl || baseUrl } : {}),
  };

  const websiteSchema = baseUrl
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteProfile.fullName,
        alternateName: [siteProfile.name, `${siteProfile.name} Portfolio`],
        url: `${baseUrl}/`,
        author: {
          '@type': 'Person',
          name: siteProfile.fullName,
        },
      }
    : null;

  const breadcrumbItems =
    path === '/' || path === '/home'
      ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' }]
      : [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl ? `${baseUrl}/` : '/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: title || path.replace('/', ''),
            item: canonicalUrl || path,
          },
        ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Ranto AI',
    alternateName: 'RantoAI',
    url: siteProfile.rantoAiUrl,
    logo: siteProfile.rantoLogoUrl,
    founder: {
      '@type': 'Person',
      name: siteProfile.fullName,
      alternateName: siteProfile.name,
    },
    description:
      'AI automation, AI agents, modern websites, and custom software agency founded by Aditya Kumar Chaurasiya.',
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="author" content={siteProfile.fullName} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteProfile.fullName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      {websiteSchema && (
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      )}
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      {includeOrganizationSchema && (
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      )}
    </Helmet>
  );
}
