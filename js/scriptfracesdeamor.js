const phrases = [
  `“Te amo porque el universo entero conspiró para ayudarme a encontrarte.” — Paulo Coelho, “El Alquimista”`,
  `En todo el mundo, no hay un corazón para mí como el tuyo. En todo el mundo, no hay un amor por ti como el mío. — Maya Angelou`,
  `“El amor verdadero todo lo cree, todo lo soporta y todo lo confía.” — Charles Dickens`,
  `“El amor no mira con los ojos, sino con el alma.” — William Shakespeare`,
  `“Mi amor es tan profundo; cuanto más te doy, más tengo, porque ambos son infinitos.” — William Shakespeare, “Romeo y Julieta”`,
  `“Amar abundantemente es vivir abundantemente, y amar para siempre es vivir para siempre.” — Henry Drummond`,
  `“Porque no fue a mi oído a quien susurraste, sino a mi corazón. No fueron mis labios a quienes besaste, sino mi alma.” — Judy Garland`,
  `“Amar y ser amado es sentir el sol por ambos lados.” — David Viscott`,
  `“Estoy tan enamorado de ti que no hay nada más.” ― Ernest Hemingway`,
  `“Nuestro amor es como el viento... No puedo verlo, pero sí sentirlo.” — Nicholas Sparks, “Un paseo para recordar”`,
  `“Te amo más de un día más.” — Joan Didion, “El año del pensamiento mágico”`,
  `“Te amo como se aman ciertas cosas oscuras, en secreto, entre la sombra y el alma.” — Pablo Neruda, “Cien sonetos de amor: XVII”`,
  `“El amor es la poesía de los sentidos.” — Honoré de Balzac`,
  `Creo que te amo. ¿De qué tengo tanto miedo? Tengo miedo de no estar segura, de un amor incurable. — La Familia Partridge, "Creo que te amo".`,
  `“Te amo más porque creo que me has amado por mí mismo y por nada más.” — John Keats`,
  `“Te amo más que a mi propia piel.” — Frida Kahlo`,
  `¿Cuánto tiempo te amaré? Mientras las estrellas estén sobre ti, y más tiempo si puedo. — Ellie Goulding, “¿Cuánto tiempo te amaré?”`,
  `Vi que eras perfecta, y por eso te amé. Luego vi que no lo eras y te amé aún más. — Angelita Lim`,
  `Confieso que lo amo, me regocijo por amarlo, agradezco al Creador del Cielo y la Tierra que me lo dio. La exultación me inunda. — Emily Dickinson`,
  `“Mi corazón está tan lleno de ti que apenas puedo llamarlo mío.” — Liana Rădulescu`,
  `“Mientras respiro y pienso, debo amarlo.” — Charlotte Brontë, “Jane Eyre”`,
  `“Mi corazón es, y siempre será, tuyo.” — Jane Austen, “Sentido y sensibilidad”`,
  `“Siempre te amaré.” — Dolly Parton, “Siempre te amaré”`,
  `Te amo como solo una chica podría amar a un chico. Sin miedo. Sin expectativas. Sin esperar nada a cambio, excepto que me permitas tenerte aquí en mi corazón. — Coco J. Ginger`,
  `“No puedes culpar a la gravedad por enamorarte.” ― Albert Einstein`,
  `Me has hechizado en cuerpo y alma, y ​​te amo, te amo, te amo. Y deseo, desde hoy en adelante, no separarme jamás de ti. — Sr. Darcy, Orgullo y prejuicio`,
  `“Solo soy una chica, parada frente a un chico, pidiéndole que la ame.” — Anna Scott, “Notting Hill”`,
  `“Cuando te das cuenta de que quieres pasar el resto de tu vida con alguien, quieres que el resto de tu vida comience lo antes posible.” — Harry Burns, “Cuando Harry conoció a Sally...”`,
  `“Disculpa la brusquedad de mi discurso, pero por muy problemático que sea, estoy enamorado... de ti”. — Graham, “The Holiday”`,
  `Te amo. Lo supe desde el momento en que te conocí. Siento haber tardado tanto en ponerme al día. Simplemente me quedé atascado. — Patrizio “Pat” Solitano Jr., “El lado bueno de las cosas”`,
  `“Espero que esté bien si te amo para siempre.” — Ally Maine, “Ha nacido una estrella”`,
  `“Te amo... ardientemente.” — Sr. Darcy, “Orgullo y prejuicio”`,
  `¡Te amo! — Princesa Leia. —Lo sé —Han Solo. —Star Wars: El Imperio Contraataca`,
  `“Gracias a tu amor, nunca seré un alma solitaria.” — Li Mu Bai, “El Tigre y el Dragón”`,
  `“Donde hay amor, hay vida.” — Mahatma Gandhi`,
  `“Amar es encontrar en la felicidad de otro tu propia felicidad.” — Gottfried Leibniz`,
  `“El amor consuela como el resplandor del sol después de la lluvia.” — William Shakespeare`,
  `“El amor es la flor de la vida.” — Victor Hugo`,
  `“Te amo no solo por lo que eres, sino por lo que soy cuando estoy contigo.” — Roy Croft`,
  `“El verdadero amor nunca se desgasta. Cuanto más se da, más se tiene.” — Antoine de Saint-Exupéry`,
  `“El amor es como el viento, no podemos verlo, pero sí sentirlo.” — Nicholas Sparks`,
  `“Amar es actuar.” — Victor Hugo`,
  `“El amor no domina; cultiva.” — Johann Wolfgang von Goethe`,
  `"El amor es el ala veloz que Dios ha dado al alma." — Michelangelo Buonarroti`,
  `"El amor es amistad puesta en música." — Joseph Campbell`,
  `"Amar es sobre todo un acto de fe." — Paulo Coelho`,
  `"El amor es la belleza del alma." — San Agustín`,
  `"Amar es arriesgarse a no ser correspondido." — Søren Kierkegaard`,
  `"Amar es dar lo que no se tiene a alguien que no lo es." — Jacques Lacan`,
  `"El amor se compone de una sola alma que habita en dos cuerpos." — Aristóteles`
];

// ciclo for
for (let i = phrases.length; i < 50; i++) { 
  phrases.push(`Frase ${i + 1}: Eres mi pensamiento favorito al despertar y mi calma al dormir.`);
}

const grid = document.getElementById('grid');

function crearTarjeta(index, texto) {
  const card = document.createElement('div');
  card.className = 'card';
  card.tabIndex = 0;

  const inner = document.createElement('div');
  inner.className = 'card-inner';

  const front = document.createElement('div');
  front.className = 'card-face card-front';
  front.innerHTML = `<div>${index}</div>`;

  const back = document.createElement('div');
  back.className = 'card-face card-back';
  back.innerHTML = `<div class="phrase">${texto}</div>`;

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  // Toggle al hacer clic o presionar Enter/Espacio
  card.addEventListener('click', () => card.classList.toggle('is-flipped'));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('is-flipped');
    }
  });

  return card;
}

function render(phrasesArray) {
  grid.innerHTML = '';
  for (let i = 0; i < phrasesArray.length; i++) {
    const num = i + 1;
    const card = crearTarjeta(num, phrasesArray[i]);
    grid.appendChild(card);
  }
}

// Shuffle utility
function shuffleArray(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

document.getElementById('shuffleBtn').addEventListener('click', () => {
  const arr = [...phrases];
  shuffleArray(arr);
  render(arr);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  render(phrases);
  document.querySelectorAll('.card').forEach(c => c.classList.remove('is-flipped'));
});

// Render inicial
render(phrases);