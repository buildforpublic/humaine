/** Case studies on mfrashad.com, shown as preview cards on the Build for Public pages. */
export type CaseStudy = {
  project: string;
  title: string;
  tagline: string;
  url: string;
  image: string;
};

export const caseStudies = {
  humaine: {
    project: "HumAIne",
    title: "A website for a movement that wants AI to make us more human, not less",
    tagline:
      "The website for HumAIne, a movement started in Kuala Lumpur for people who want to use AI fully and stay deeply human, where anyone can read and sign its manifesto.",
    url: "https://www.mfrashad.com/projects/humaine",
    image: "https://www.mfrashad.com/case-studies/humaine/thumb.webp",
  },
  buildforpublic: {
    project: "Build for Public",
    title: "Building a volunteer team that ships free websites for NGOs",
    tagline:
      "A digital-volunteering movement where builders make free, open-source websites for NGOs in a day, then hand them over so the staff can keep them running with AI.",
    url: "https://www.mfrashad.com/projects/buildforpublic",
    image: "https://www.mfrashad.com/case-studies/buildforpublic/thumb.webp",
  },
} satisfies Record<string, CaseStudy>;

/** Case-study URL for a Build for Public project slug. */
export const caseStudyUrl = (slug: string) => `https://www.mfrashad.com/projects/${slug}`;
