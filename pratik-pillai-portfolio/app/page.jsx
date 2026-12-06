import Archive from '../components/Archive';
import data from '../content/portfolio.json';
export default function Home() {
  return <main><Archive/><section id="about" className="about"><img src="/media/pratik.webp" alt="Pratik Pillai working at his laptop" loading="lazy"/><div><p className="label">Behind the work</p><h2>Pratik Pillai</h2><p>I’m a Mumbai-based cinematographer, editor and AI filmmaker. Sometimes my work starts with a camera. Sometimes it starts with an edit, a line for an ad, or an image I want to build with AI.</p></div></section><footer id="contact"><p className="label">Mumbai · Available across India</p><h2>What are you making?</h2><p>Have a shoot, an edit or an AI film in mind?</p>{data.email && <a className="button" href={'mailto:'+data.email}>Email Pratik</a>}</footer></main>;
}
