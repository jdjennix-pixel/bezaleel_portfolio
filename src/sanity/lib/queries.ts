import { groq } from 'next-sanity';

// PROJECTS
export const projectsQuery = groq`*[_type == "project"] | order(year desc) {
  _id,
  title,
  company,
  "slug": slug.current,
  headline,
  year,
  timeline,
  services,
  image,
  heroMedia,
  websiteUrl,
  metricsPoint1,
  metricsPoint2,
  metricsPoint3
}`;

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  company,
  "slug": slug.current,
  headline,
  year,
  timeline,
  services,
  image,
  websiteUrl,
  overview,
  challenges,
  impact,
  gridImage1,
  gridImage2,
  metricsImage,
  metricsPoint1,
  metricsPoint2,
  metricsPoint3,
  stage1,
  stage2,
  stage3,
  heroMedia,
  heroVideo,
  "heroVideoUrl": heroVideo.asset->url,
  "heroVideoMimeType": heroVideo.asset->mimeType,
  responsiveScreens
}`;

// BLOGS
export const blogsQuery = groq`*[_type == "blog"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  date,
  author,
  readTime,
  category,
  content
}`;

export const blogBySlugQuery = groq`*[_type == "blog" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  date,
  author,
  readTime,
  category,
  content
}`;

// BRANDS
export const brandsQuery = groq`*[_type == "brand"] | order(name asc) {
  _id,
  name,
  logo,
  websiteUrl
}`;

// TEAM
export const teamMembersQuery = groq`*[_type == "teamMember"] | order(order asc) {
  _id,
  name,
  role,
  avatar,
  bio,
  socials
}`;
