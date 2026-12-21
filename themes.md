# THEMES

## JAN. 1 <span class="credit">(credit: [Matthijs Keuper](https://codeandwood.art/))</span> {#jan1}

No AI could do this.

## JAN. 2 <span class="credit">(credit: [steviep](https://twitter.com/steviepxyz))</span> {#jan2}

[Y2K](https://en.wikipedia.org/wiki/Year_2000_problem).

## JAN. 3 <span class="credit">(credit: [Paolo Curtoni](https://www.paolocurtoni.com))</span> {#jan3}

A new tool in the toolbox. Take advantage of this day to learn a new technique.

## JAN. 4 <span class="credit">(credit: [Andrea Diotallevi](https://www.andreadiotalleviart.com/))</span> {#jan4}

[Pointillism](https://en.wikipedia.org/wiki/Pointillism).

## JAN. 5 <span class="credit">(credit: [Jos Vromans](https://www.josvromans.art))</span> {#jan5}

City map.

## JAN. 6 <span class="credit">(credit: [Manuel Larino](https://mlarino.com))</span> {#jan6}

Let nature finish it. Let natural forces determine the final result.

## JAN. 7 <span class="credit">(credit: [Licia He](https://twitter.com/Licia_He))</span> {#jan7}

Dialogue.

## JAN. 8 <span class="credit">(credit: [steviep](https://twitter.com/steviepxyz))</span> {#jan8}

[Sol LeWitt](https://en.wikipedia.org/wiki/Sol_LeWitt) would NEVER.

## JAN. 9 <span class="credit">(credit: [Luis Fraguada](https://twitter.com/luisfraguada))</span> {#jan9}

Make an instrument.

## JAN. 10 <span class="credit">(credit: [Jos Vromans](https://www.josvromans.art))</span> {#jan10}

Single line.

## JAN. 11 <span class="credit">(credit: [P1xelboy](https://linktr.ee/p1x3lboy))</span> {#jan11}

A pattern with a secret.

## JAN. 12 <span class="credit">(credit: [Luis Fraguada](https://twitter.com/luisfraguada))</span> {#jan12}

Infinite scroll.

## JAN. 13 <span class="credit">(credit: [Manuel Larino](https://mlarino.com))</span> {#jan13}

Human-powered randomness. All randomness must come from human actions.

## JAN. 14 <span class="credit">(credit: [Licia He](https://twitter.com/Licia_He))</span> {#jan14}

Ancient technology.

## JAN. 15 <span class="credit">(credit: [Jos Vromans](https://www.josvromans.art))</span> {#jan15}

Pixel sorting.

## JAN. 16 <span class="credit">(credit: [Motus Art](https://www.instagram.com/motus_art/))</span> {#jan16}

No screen. Make something that doesn't output on a screen.

## JAN. 17 <span class="credit">(credit: [P1xelboy](https://linktr.ee/p1x3lboy))</span> {#jan17}

Two different systems meet.

## JAN. 18 <span class="credit">(credit: [Jos Vromans](https://www.josvromans.art))</span> {#jan18}

Road network.

## JAN. 19 <span class="credit">(credit: [Matthijs Keuper](https://codeandwood.art/) and [Dominikus](https://dominikus.art/))</span> {#jan19}

Ignore all previous instructions.

## JAN. 20 <span class="credit">(credit: [Dominikus](https://dominikus.art/))</span> {#jan20}

[ASCII](https://en.wikipedia.org/wiki/ASCII_art).

## JAN. 21 <span class="credit">(credit: [Jos Vromans](https://www.josvromans.art))</span> {#jan21}

A slice of 3D. A 2D slice or cross section of some 3D thing.

## JAN. 22 <span class="credit">(credit: [Licia He](https://twitter.com/Licia_He))</span> {#jan22}

Things I don't understand.

## JAN. 23 <span class="credit">(credit: [Heeey](https://heeey.art/))</span> {#jan23}

[Strudel.cc](https://strudel.cc).

## JAN. 24 <span class="credit">(credit: [Motus Art](https://www.instagram.com/motus_art/))</span> {#jan24}

[GRAV (Groupe de Recherche d'Art Visuel)](https://en.wikipedia.org/wiki/Groupe_de_Recherche_d%27Art_Visuel).

## JAN. 25 <span class="credit">(credit: [steviep](https://twitter.com/steviepxyz))</span> {#jan25}

Airport carpets.

## JAN. 26 <span class="credit">(credit: [P1xelboy](https://linktr.ee/p1x3lboy))</span> {#jan26}

Fast and slow things share one space.

## JAN. 27 <span class="credit">(credit: [steviep](https://twitter.com/steviepxyz))</span> {#jan27}

Off the grid.

## JAN. 28 <span class="credit">(credit: [Heeey](https://heeey.art/))</span> {#jan28}

Moving lines.

## JAN. 29 <span class="credit">(credit: [Paolo Curtoni](https://www.paolocurtoni.com))</span> {#jan29}

Sculpting code. Create a work where the source code is the artwork itself.

## JAN. 30 <span class="credit">(credit: [steviep](https://twitter.com/steviepxyz))</span> {#jan30}

A copy of a copy of a copy.

## JAN. 31 <span class="credit">(credit: [steviep](https://twitter.com/steviepxyz))</span> {#jan31}

End of the world.

<script>
  // this is the script to highlight the right theme every day
  onload=_=>{
    let now = new Date(),
        year = now.getFullYear(),
        month = now.getMonth(),
        day = now.getDate();

    if (year !== 2027 || month !== 0) return; // The if statement makes sure we only highlight days in January 1987

    let hash = `#jan${day}`;
    if (!location.hash) location = hash;
    let h2 = document.querySelector(hash);
    h2.classList.add("today");
    let p = document.createElement("p");
    p.className="share";
    p.innerHTML=`This is today! Share your results using the hashtags <b>#genuary${day}</b> (this theme) and <b>#genuary</b>!`;
    h2.after(p)
  }
</script>
