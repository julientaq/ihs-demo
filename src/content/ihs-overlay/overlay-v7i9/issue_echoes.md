---
published: true
title: Echoes
vol: 7 
issue: 9 
date: 2026-01-04
publishedDate: April 2026
stylesheet: "/css/overlay/echoes.css"
width: 297mm
height: 420mm
id: overlay-v7i9 
color: "unknown"
background: "white"
toc:
    - title: "A Note from the Editors"
      url: "https://utopianscholastic.pubpub.org/pub/apgwuihv/release/1"
      author: "Anton Bruder"
      img:
        filename: "01_intro.jpg"
        alt: 
        credit: zeitgenössischer Maler - Gedenkseite Thomas von Kempen
    - title: "After All This Time"
      url: "https://janahorn.bandcamp.com/track/after-all-this-time"
      author: "Jana Horn"
      img:
        filename: "02_jana.jpg"
        alt: 
        credit: The Window Is The Dream album art
    - title: "Stephen Fry reads Nick Cave's stirring letter about ChatGPT and human creativity"
      url: "https://youtu.be/iGJcF4bLKd4?si=_yiq_1QPykurbTpr"
      author: "Nick Cave"
      img:
        filename: "03_creation.jpg"
        alt: 
        credit: Creation I by Franz Marc
    - title: "Jabberwiki: The Educational Response"
      url: "https://web.archive.org/web/20170519005848/http://blogs.britannica.com/2007/06/jabberwiki-the-educational-response-part-ii/"
      author: "Michael Gorman"
      img:
        filename: "04_jabberwocky.jpg"
        alt: 
        credit: The Jabberwock, as illustrated by John Tenniel, 1871
    - title: "Hi, It’s Me, Wikipedia, and I Am Ready for Your Apology"
      url: "https://www.mcsweeneys.net/articles/hi-its-me-wikipedia-and-i-am-ready-for-your-apology"
      author: "Tom Ellison"
      img:
        filename: "05_wikipedia-logo-v2.svg"
        alt: 
        credit: Wikipedia logo
    - title: "On Mass Media Populism"
      url:  http://archive.org/details/turningbackclock0000ecou"
      author: "Umberto Eco"
      img:
        filename: "06_clock.jpg"
        alt: 
        credit: "Clock-watch, Watchmaker: Joseph Martineau, Sr., ca. 1760"
    - title: "Phonurgia Nova sive Coniugium Mechanicophysicum artis et naturae Paranympha Phonosophia" 
      url: http://archive.org/details/bub_gb_cLlCAAAAcAAJ
      author: "Athanasius Kircher"
      img:
        filename: "07_kircherearthfires.jpg"
        alt: 
        credit: Kircher's model of the Earth's internal fires, from Mundus Subterraneus
    - title: "Humanities Future; or, Don’t Quit Lit"
      url: https://dx.doi.org/10.1353/vp.2025.a987312
      author: "Laura Eriks Cline"
      img:
        filename: "08_dontquit.jpg"
        alt: 
        credit: Eye idol ca. 3700–3500 BCE
    - title: "The Bomb and the General"
      url: "http://archive.org/details/bombgeneral0000ecou"
      author: "Umberto Eco"
      img:
        filename: "09_general.jpg"
        alt: 
        credit: cover art
    - title: "Echoes"
      url: "https://www.youtube.com/watch?v=OWwEqxG7RVo"
      author: "Pink Floyd"
      img:
        filename: "10_echoes.jpg"
        alt: 
        credit: Echo by Alexandre Cabanel 1874
---

{%- for b in toc -%}<li class="entry" style="background-image: url(/images/{{ id }}/{{ toc[loop.index - 1].img.filename }})">
    <!-- <img class="echo" -->
    <!--     src="/images/{{ id }}/{{ toc[loop.index - 2].img.filename }}" -->
    <!--     alt="{{ b.img.alt | default(b.img.credit) }}" -->
    <!-- > -->
    <img
        src="/images/{{ id }}/{{ b.img.filename }}"
        alt="{{ b.img.alt | default(b.img.credit) }}"
    >
    <span class="letter">{{ name[loop.index - 1] }}</span>
    <div class="entry-content">
        <span class="author">{{ b.author }}</span>
        <span class="title">{{ b.title }}</span>
    <a href="{{ b.url }}">
        {{ b.url | wbrToUrlInline | markdownifyInline | safe }}
    </a>
    </div>
    <span class="qr">
        {{ b.url | qrgen(pageitem.data.color, pageitem.data.background) | safe }}
    </span>
</li>
{%- endfor %}
