import { projects } from '../../content'
import { Portfolio } from '../../portfolio'
export function generateStaticParams () {
  return projects.map(({ slug }) => ({ slug }))
}
export async function generateMetadata ({ params }) {
  const { slug } = await params
  const item = projects.find(p => p.slug === slug)
  return { title: item.name, description: item.text }
}
export default async function Project ({ params }) {
  const { slug } = await params
  return <Portfolio slug={slug} />
}
