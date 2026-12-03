import { POSTERS } from './index';

export default function PosterTest() {
  return (
    <div className="ptest">
      <h1>Poster test sheet</h1>
      {POSTERS.map(({ slug, title, Poster, crops }) => (
        <section key={slug} className="ptest__row">
          <h2>{title}</h2>
          <div className="ptest__frame ptest__frame--full"><Poster /></div>
          {crops.map((c) => (
            <div key={c} className="ptest__frame"><Poster viewBox={c} /></div>
          ))}
        </section>
      ))}
    </div>
  );
}
