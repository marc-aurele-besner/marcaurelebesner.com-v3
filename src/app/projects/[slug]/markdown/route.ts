import { getProjectBySlug, isProjectIndexable, projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { buildProjectMarkdown } from "@/utils/llms";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter(isProjectIndexable).map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !isProjectIndexable(project)) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(buildProjectMarkdown(project), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${siteConfig.url}/projects/${slug}>; rel="canonical"`,
    },
  });
}
