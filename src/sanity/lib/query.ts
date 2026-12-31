import { defineQuery } from 'next-sanity';

export const NAVIGATION_QUERY = defineQuery(`*[_type == 'siteSettings'][0]{
  navigations[]{
    _key,
    label,
    href
  },
  "logoURL": primaryLogo.asset->url,
  "logoAlt": primaryLogo.alt,
  "mobileLogoUrl": secondaryLogo.asset->url,
  "mobileLogoAlt": secondaryLogo.alt
}`);

export const FOOTER_QUERY = defineQuery(`
{
  "footer": *[_type == 'siteSettings'][0]{
    "text": footerText,
    "logoURL": primaryLogo.asset->url,
    "logoAlt": primaryLogo.alt
  },
  "info": *[_type == 'about-me'][0]{
    "city": info.city,
    "state": info.state,
    "country": info.country,
    "email": info.email,
  }
}`);

export const HOME_PAGE_QUERY = defineQuery(`{
  "hero": *[_type == 'about-me'][0]{
    "roles": currentRoles[],
    "city": info.city,
    "state": info.state
  },
  "techStacks": *[_type == 'techStack'
             && defined(slug.current)]
              | order(prefix asc){
              _id,
              name,
              stacks,
              prefix,
              "total": count(stacks)
             },
  "projects": *[_type == 'project'
               && defined(slug.current)]
                | order(prefix desc){
                _id,
                "slug": slug.current,
                "imageUrl": imageUrl.asset->url,
                "alt": imageUrl.alt,
                isAI,
                name,
                excerpt,
                stacks,
                repoUrl,
                siteUrl,
                prefix,
               },
  "experiences": *[_type == 'experience'
                  && defined(slug.current)]
                  | order(startedAt){
                    _id,
                    startedAt,
                    role,
                    "details": body[],
                    name,
                    "organization": coalesce(organization)
                  },
  "principles": *[_type == 'about-me'].principles[]{title},
}`);

export const IDENTITY_PAGE_QUERY = defineQuery(`{
  "stacks": *[_type == 'techStack'
           && defined(slug.current)]{
              name,
              _id,
              "languages": stacks[]
           },
  "body": *[_type == 'about-me'][0].body,
  "testimonials": *[_type == 'about-me'][0].testimonials,
  "roles": *[_type == 'about-me'][0].currentRoles[]{
    _key,
    name,
    desc
  }
}`);

export const CREDENTIAL_PAGE_QUERY = defineQuery(`{
  "name": "sai say noom leng",
  "aboutMe": *[_type == 'about-me'][0]{
    "summary": resumeBio,
    "roles": currentRoles[]{
    _key,
    desc,
    name
    },
    "metadata": info{
    city,
    state
    },
    "educations": educations[]
                  |order(startedAt desc){
                    _key,
                    name,
                    startedAt,
                    endedAt,
                    degree,
                    isBreak,
                    location
                  }
  },
  "socialLinks": {
    "gitHub": "github.com/saisaynoomleng",
    "linkedIn": "linkedin.com/in/sai-say-noom-leng-72a94031a"
  },
  "technicalSkills": *[_type == 'techStack'
                      && defined(slug.current)]
                      | order(prefix){
                        name,
                        _id,
                        stacks,
                      },
  "experience": *[_type == 'experience']
                | order(startedAt desc){
                  name,
                  role,
                  startedAt,
                  endedAt,
                  body,
                  organization,
                  techRelated
                 },
  "projects": *[_type == 'project'
              && defined(slug.current)]
                | order(prefix desc){
                  name,
                  "slug": slug.current,
                  repoUrl,
                  siteUrl,
                  excerpt,
                  "tag": tag->name,
                  solution
              }
}`);

export const PROTOCOLS_PAGE_QUERY = defineQuery(`*[_type == 'about-me'][0]{
  "flows": developmentFlow[]{
    title,
    prefix,
    _key,
    desc
  },
  "principles": principles[]{
    _key,
    prefix,
    title,
    body
  },
  philosophy
}`);

export const RECRUITER_PAGE_QUERY = defineQuery(`*[_type == 'about-me'][0]{
  "spec": {
    "roles" : currentRoles[].name,
    "location": info {
                  city,
                  state,
                  country
                },
    "setup": info.setup,
    "availablity": info.availability,
  },
  "featuredProjects": *[_type == 'project' 
                      && isFeatured == true]{
                        _id,
                        name,
                        "slug": slug.current,
                        totalCommit,
                        myCommit
                      },
  "totalFeaturedProjects": count(*[_type == 'project' 
                                && isFeatured == true])
}`);

export const ALL_PROJECTS_QUERY = defineQuery(`*[_type == 'project'
 && defined(slug.current)]
  | order(prefix desc){
    name,
    "slug": slug.current,
    repoUrl,
    siteUrl,
    excerpt,
    prefix,
    "category": category->name,
    "tag": tag->name,
    "imageUrl": imageUrl.asset->url,
    "imageAlt": imageUrl.alt,
    _updatedAt,
 }`);

export const PROJECT_DETAIL_PAGE_QUERY = defineQuery(`*[_type == 'project'
 && defined(slug.current)
 && slug.current == $slug][0]{
  name,
  excerpt,
  role,
  "stacks": stacks,
  "models": models[],
  integratioins,
  siteUrl,
  repoUrl,
  "seo": seo{
    metaTitle,
    metaDescription,
    noIndex,
    "ogImage": ogImage.asset->url,
    "ogAlt": ogImage.alt
  },
  isAI,
  isPrivate,
  "commits": {
    "total": totalCommit,
    "mine": myCommit
  },
  testCases,
  coverage,
  performance,
  problem,
  solution,
  architecture,
  tradeOff,
  walkthrough,
  nextVersion
 }`);

export const ALL_BLOGS_QUERY_DESC = defineQuery(`*[_type == 'blog'
 && defined(slug.current)]
  | order(publishedAt desc){
  name,
  "slug": slug.current,
  publishedAt,
  excerpt,
  "category": category->name,
  "tag": tag->name,
  "imageUrl": imageUrl.asset->url,
  "imageAlt": imageUrl.alt
 }`);

export const ALL_BLOGS_QUERY_ASC = defineQuery(`*[_type == 'blog'
 && defined(slug.current)]
  | order(publishedAt asc){
  name,
  "slug": slug.current,
  publishedAt,
  excerpt,
  "category": category->name,
  "tag": tag->name,
  "imageUrl": imageUrl.asset->url,
  "imageAlt": imageUrl.alt,
  _updatedAt
 }`);

export const BLOG_DETAIL_QUERY = defineQuery(`*[_type == 'blog'
 && defined(slug.current)
 && slug.current == $slug][0]{
  name,
  "slug": slug.current,
  excerpt,
  minRead,
  publishedAt,
  "tag": tag->name,
  "category": category->name,
  body,
  "imageUrl": imageUrl.asset->url,
  "imageAlt": imageUrl.alt,
  "seo": seo{
    metaTitle,
    metaDescription,
    "ogImage": ogImage.asset->url,
    "ogAlt": ogImage.alt,
    noIndex
  }
 }`);

export const ALL_EXPERIENCES_QUERY = defineQuery(`*[_type == 'experience'
 && defined(slug.current)]
  | order(startedAt asc){
  name,
  startedAt,
  role,
  "organization": coalesce(organization),
  "detail": body[]
 }`);
