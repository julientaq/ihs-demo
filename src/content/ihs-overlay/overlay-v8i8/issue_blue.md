---
published: true
title: Blue
vol: 8 
issue: 9
date: 2026-01-09
publishedDate: September 2026
stylesheet: "/css/overlay/blue.css"
width: 297mm
height: 420mm
id: overlay-v8i8 
color: "darkblue"
background: "white"
toc:
    - title: "Bluefinding"
      url: "https://vinespeed.bandcamp.com/album/bluefinding"
      author: "Art Levy"
      img:
        filename: "01_Bluefinding.jpg"
        alt: 
        credit:
    - title: "Deep Maps: Blue Humanities "
      url: "https://tapestries.media/u/jameslouis.smith/Deep-Maps-Blue-Humanities"
      author: "James Louis Smith"
      img:
        filename: "02_Deep_Maps.jpg"
        alt: 
        credit:
    - title: "Toward a phenomenology of mystification: The ambivalence of magic among AI technologists "
      url: "https://journals.sagepub.com/doi/10.1177/14634996261470761"
      author: "Rodrigo Ochigame and Graham Jones"
      img:
        filename: "03_mystification.jpg"
        alt: 
        credit:
    - title: "Lament for the MIT Libraries "
      url: "https://fnl.mit.edu/lament-for-the-mit-libraries/"
      author: "Elizabeth Cavicchi"
      img:
        filename: "04_MIT.png"
        alt: 
        credit:
    - title: "Three Economies of Transcendence  "
      url: "https://manifold.umn.edu/projects/righi-9781452973678"
      author: "Andrea Righi"
      img:
        filename: "05_transcendence.jpg"
        alt: 
        credit:
    - title: A Better World Is Not Possible 
      url:  "https://lareviewofbooks.org/article/dangerous-dirty-violent-young-ayers-dohrn-weather-underground/"
      author: "Emmett Rensin"
      img:
        filename: "06_better_world.jpg"
        alt: 
        credit:
    - title: "A Rainbow Portal " 
      url: https://elmergomer.com/blog/a-rainbow-portal/
      author: "Elmer Gomer"
      img:
        filename: "07_Rainbow.jpg"
        alt: 
        credit:
    - title: "Declaration of the Independence of the Human Spirit"
      url: https://fr.wikipedia.org/wiki/D%C3%A9claration_de_l%27ind%C3%A9pendance_de_l%27Esprit
      author: "Romain Rolland"
      img:
        filename: "08_declaration.jpg"
        alt: 
        credit:
    - title: "Light of a Clear Blue Morning"
      url: "https://www.youtube.com/watch?v=RfinvuRolR0"
      author: "Dolly Parton"
      img:
        filename: "09_New_Morning.jpg"
        alt: 
        credit:
    - title: "The Blue of Distance "
      url: "https://onlinelibrary.wiley.com/doi/pdf/10.1111/j.0044-0124.2005.00924.x"
      author: "Rebecca Solnit"
      img:
        filename: "10_distance.jpg"
        alt: 
        credit:
---
{%set name = "ihsoverlay" %}
{%- for b in toc -%}<li class="entry">
    <img
        src="/images/{{ id }}/{{ b.img.filename }}"
        alt="{{ b.img.alt | default(b.img.credit) }}">
    <span class="letter">{{ name[loop.index - 1] }}</span>
    <div class="entry-content">
        <span class="author">{{ b.author }}</span>
        <span class="title">{{ b.title }}</span>
        <a href="{{ b.url }}">
            {{ b.url | wbrToUrlInline | markdownifyInline | safe }}
        </a>
        <span class="qr">
            {{ b.url | qrgen(pageitem.data.color, pageitem.data.background) | safe }}
        </span>
        <span class="credit">{{ b.img.credit }}</span>
    </div>
</li>
{%- endfor %}
