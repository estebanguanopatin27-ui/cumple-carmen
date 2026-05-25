const music = document.getElementById("bg-music");

const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", () => {

    music.play();

    musicButton.innerHTML = "💙 Música reproduciéndose";
});
const countdown = () => {

    const targetDate = new Date("May 26, 2026 11:05:00").getTime();

    const now = new Date().getTime();

    const difference = targetDate - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) /
        1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    if(difference < 0){

        clearInterval(interval);

        document.getElementById("app").innerHTML = `
        
        <div class="final-screen fade">

            <h1 class="title">
                Este día es tan especial como tú 💙
            </h1>

            <div class="gallery">

                <img src="images/foto1.jpeg">
                <img src="images/foto2.jpeg">
                <img src="images/foto3.jpeg">
                <img src="images/foto4.jpeg">
                <img src="images/foto5.jpeg">

            </div>

            <div class="heart-container">

                <button id="heartButton">
                    💙
                </button>

            </div>

        </div>
        `;

        document.getElementById("heartButton").addEventListener("click", () => {

            document.getElementById("app").innerHTML = `

            <div class="poem-screen fade">

                <h1 class="poem-title">
                    Para ti, Carmen Pinto
                </h1>

                <div class="paper">

                    <p id="poem"></p>

                </div>

            </div>
            `;

            const text = `Para tus 22, Carmencita,
Hoy el tiempo se detiene un momento,
porque hace 22 años nació alguien
capaz de iluminar la vida de muchas personas
sin siquiera darse cuenta.
Y sé que a veces dices
que tu cumpleaños no es importante,
pero cómo no va a serlo
si el día en que llegaste al mundo
también comenzó la felicidad de muchas personas
que hoy sonríen gracias a ti.
Eres de esas almas difíciles de encontrar,
de las que abrazan sin tocar,
de las que curan con palabras simples,
de las que convierten los días grises
en lugares donde todavía existe esperanza.
Tu corazón está hecho de amor,
de un amor tan puro y sincero
que hasta en los momentos más oscuros
logra ser una luz para los demás.
Y aunque quizá no siempre lo notes,
hay muchísimas personas que te quieren,
que agradecen tu existencia,
tu risa, tu forma de escuchar,
tu manera tan hermosa de ser tú.
Porque tienes algo especial, Carmencita.
Algo que no se aprende ni se finge.
Es esa calidez que transmites,
esa paz que dejas,
esa forma tan bonita de hacer sentir importantes
a quienes te rodean.
Tu alma desborda sentimientos bellos.
Se nota en cada detalle,
en cada gesto pequeño,
en la ternura con la que miras el mundo
aunque a veces el mundo no haya sido tan tierno contigo.
Y ojalá algún día puedas verte
como te ven las personas que te aman:
como alguien invaluable,
irremplazable,
como una estrella que incluso en silencio
sigue iluminando todo alrededor.
Hoy no solo celebras un cumpleaños.
Hoy se celebra tu existencia,
la suerte de coincidir contigo,
la alegría de escucharte,
de tenerte cerca,
de saber que alguien como tú existe.
Feliz cumpleaños número 22, Carmencita.
Que nunca te falte amor,
que jamás dudes de lo importante que eres,
y que la vida te devuelva, multiplicado,
todo lo bonito que entregas cada día.
Y antes de terminar,
quiero que sepas algo que nace desde lo más profundo de mi corazón:
te amo muchísimo.
Te amo por la persona tan increíble que eres,
por la luz que llevas dentro,
por la paz que transmites,
por cada sonrisa tuya que logra alegrarme el día.
Tal vez las palabras nunca sean suficientes
para explicar todo lo que significas para mí,
pero aun así quiero intentarlo,
porque mereces saber
que eres una de las personas más importantes de mi vida
y que mi cariño por ti es inmenso, sincero y real.
Nunca olvides cuánto vales, Carmencita.
Porque para mí,
eres simplemente inolvidable.
Y hoy, en este día tan especial,
solo deseo que Dios cuide cada paso de tu vida,
que tu corazón siempre encuentre paz,
y que nunca te falten razones para sonreír.
Como dice la palabra en Números 6:24-26:
“Que el Señor te bendiga y te guarde;
que haga resplandecer su rostro sobre ti
y tenga de ti misericordia;
que vuelva hacia ti su mirada
y te conceda paz.”
Porque alguien con un alma tan hermosa como la tuya
merece todas las bendiciones,
todo el amor
y toda la felicidad del mundo.`;

            let i = 0;

            function typeWriter(){

                if(i < text.length){

                    document.getElementById("poem").innerHTML += text.charAt(i);

                    i++;

                    setTimeout(typeWriter, 40);
                }
            }

            typeWriter();
            
            window.scrollTo(0, 0);

        });

    }

};

const interval = setInterval(countdown, 1000);