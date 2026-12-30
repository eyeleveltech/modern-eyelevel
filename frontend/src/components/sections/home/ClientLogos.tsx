import s from "./Home.module.css";

// Files are in public/home/logos. To add one: a see-through logo about 120 px high.
const clientLogos = [
  ["Joyalukkas", "joyalukkas.webp"],
  ["Dinamalar", "dinamalar.webp"],
  ["Brigade Group", "brigade-group.svg"],
  ["Right Hospitals", "right-hospitals.webp"],
  ["VOSO Sports", "voso-sports.webp"],
  ["Her Will", "her-will.webp"],
  ["TNPPL", "tnppl.webp"],
  ["Ohokids", "ohokids.webp"],
  ["Rizzfitt", "rizzfitt.webp"],
  ["Secret Alchemist", "secret-alchemist.webp"],
  ["Vilaasa Estates", "vilaasa-estates.webp"],
  ["Tamil Nadu Pickleball Association", "tamil-nadu-pickleball-association.webp"],
  ["VERTX", "vertx.svg"],
  ["Liza Royale", "liza-royale.webp"],
  ["Da One Sports", "da-one-sports.webp"],
  ["Pickabuuu", "pickabuuu.webp"],
  ["Hi Living", "hi-living.webp"],
  ["Lalteen", "lalteen.webp"],
  ["Gataca", "gataca.webp"],
  ["Heaven\u2019s Elix", "heavens-elix.webp"],
  ["Women\u2019s Premier Pickleball League", "womens-premier-pickleball-league.webp"],
  ["Bengaluru Jawans", "bengaluru-jawans.webp"],
  ["Chennai Super Champs", "chennai-super-champs.webp"],
];

const ClientLogos = () => {
  return (
    <section className={`${s.sheet} ${s.cream} ${s.brands}`}>
      <div className={s.wrap}>
        <h2>Brands we&rsquo;ve worked with</h2>
        <ul className={s.logos}>
          {clientLogos.map(([name, file]) => (
            <li key={name}>
              <img src={`/home/logos/${file}`} alt={name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
