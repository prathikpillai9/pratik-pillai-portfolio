import data from '../../../content/portfolio.json';
import { notFound } from 'next/navigation';
import Link from 'next/link';
export const generateStaticParams = () => data.films.map(({slug}) => ({slug}));
export default async function FilmPage({params}) {
  const {slug} = await params;
  const film = data.films.find(item => item.slug === slug);
  if (!film) notFound();
  return <main className="detail"><Link href="/#work">Back to work index</Link><p className="label">{film.category} / {film.role}</p><h1>{film.title}</h1><video controls playsInline preload="metadata" poster={film.poster} src={film.fullVideo}/>{film.sample && <p>Concept preview for the portfolio design.</p>}</main>;
}
