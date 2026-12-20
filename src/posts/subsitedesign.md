---
title: "Subsite Design Explanation"
layout: "post.html"
created: 2026-12-20
date: git Last Modified
tags:
    - website
---
Hi. Designing websites is really fun, so I wanted to talk about my thought process behind the design of my two "subsites," or "zones," as I like to call them, my [UTAU zone](/utau) and [The Calzone](/calogado).  

## General design philosophy

1.  Relatively minimalist
    
As I've talked about previously, websites with too much stuff make my eyes ache and severely confuse me. So, I wanted to be minimalist without making an ugly site.

2.  Mobile responsive 

My main website is mobile responsive, so I wanted my Zones to be the same way. A majority of my site's visitors are from a PC[^1], but for the small percentage that's on mobile: I got you.

3.  As little CSS as possible
    
Kind of ties into the minimalist thing. This is mostly a little challenge to myself to see how many lines of CSS I truly need. Currently, my [main style](/assets/css/style.css) has less than 330 lines of CSS! And that's with making it all pretty and stuff.

## UTAU zone

### Home page

![UTAU zone home page](/assets/img/utauzone.png)

### CSS

<pre>
<code>
header {
    font-weight: 700;
    font-size: 1.75rem;
}
body {
    max-width: 600px;
    font-family: Tahoma, sans-serif;
    line-height: 1.65rem;
    padding: .5rem;
}
nav { 
    display: flex;
    flex-wrap: wrap;
    & a {
        padding: 15px;
    }
}
footer {
    padding-top: 5%;
}
h1 {
    &::first-letter {
        color: red;
    }
    padding-bottom: 1rem;
}
::marker {
    color:red;
}
a:hover {
    text-decoration-style: wavy;
    color: red;
}
img {
    margin: 10px;
    max-height: 50%;
    max-width: 60%;
    border: 2.5px solid black;
}
.side {
    float:right;
    height:250px;
    width:250px;
    @media screen and (max-width:600px) {
        float:none;
    }
}
</code>
</pre>

### Thoughts

It's a minimalist layout (with minimal CSS). Everything's shifted to the left. This was inspired by other webmasters who shift their website in a certain direction. I always thought that was cool. I wanted to try it out for myself.

My main website and its subsections are all different colors! My main one's purple (my favorite color's purple), my UTAU zone is red (my UTAU, Shiro, is red), and The Calzone is — of course — green.

Recently, I discovered the [psuedo-element <code>::first-letter</code>](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::first-letter), which lets you change the look of the first letter in a header, paragraph, etc. I decided to try this out by making the <code>::first-letter</code> of a <code>\<h1></code> red. I think it looks pretty good. (Initally, I tried this on my main website, but combined with the underline, it was ugly.)

I chose the font Tahoma because it's a [web-safe font](https://www.w3schools.com/cssref/css_websafe_fonts.php) that looks nice at big sizes and is legible on all sizes. I tried Verdana, a similar-looking font, but it had too much space between the letters, so it looked strange.

Pages on my main website include the "website last updated" date along with the "page last updated" date, but for a subsection, it doesn't make sense to include the "website last updated" date.

Also, on Neocities, update screenshots are sorted in reverse alphabetical order (Z → A), so every Neocities activity update showed my UTAU zone first (/**u**tau/)[^2]. (The "website last updated" thing is generated with Eleventy whenever I push my site to GitHub.) This was annoying. This was not behavior I wanted, so I removed it.

A layout like this is very close to being inherently responsive, which is good because I didn't need that much to make it work on mobile. The only media query is used to stop <code>.side</code> (for side images) from floating at a small screen size.

If you can't tell from my code, I absolutely love [semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/Semantics) and I think it's the best ever. I rarely use classes because I love semantic HTML too much. Creating a new CSS class makes me feel bad. I'd marry semantic HTML if I could.

## The Calzone

### Page

![Calzone page](/assets/img/calzone.png)

### CSS
<pre>
<code>
body {
  font-size: 20px;
  font-family: Georgia, serif;
  line-height: 1.4;
  color: #3D3D3D;
  max-width: 700px; 
  margin: 5% auto;
}
::marker {
  color:lightgreen;
}
header {
  text-align: center;
}
img, video {
  max-height:100%;
  max-width:100%;
  border: 3px solid #3D3D3D;
}
a {
  color:#444;
  text-decoration: underline #3D3D3D 3px;
  &:hover {
    background-color: lightgreen;
  }
}
aside {
  position: fixed;
  font-size:22px;
  top: 15vh;
  left: 5vw;
}
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  grid-gap: 8px;
}
#galimg {
  max-width:100%;
  max-height:100%;
}
main {
  line-height:1.6;
}
label {
  cursor: pointer;
  vertical-align: super;
  line-height: 1;
  font-size: .75em;
  padding-left: .1em;
}
label:before {
  content:"[";
}
label:after {
  content:"]";
}
label + input,
label + input + small {
  display: none;
}
input:checked + small {
  display: block;
  padding: .8em 0 1em 2.5vw;;
}
.side {
  float: right;
  margin: 1.5rem;
  height: 250px;
  width: 250px;
  @media screen and (max-width:600px) {
    float:none;
  }
}
@media screen and (max-width: 1200px) {
  aside {
    display: none;
  }
}
@media screen and (max-width: 800px) {
  main {
    margin: 1rem;
  }
}
</code>
</pre>

### Thoughts

This has a bit more code than my UTAU zone; slightly less than 80 lines, to be exact. It's inspired by the look of [avogado6's UTAU website](https://avogado6.wixsite.com/calogado/calogado-001), since it's about avogado6's UTAU, but I didn't want to try and _copy_ the design; I wanted to make my own thing, and I felt like it would be a bit overstepping to copy. 

I've tried to make The Calzone look like a newspaper. I'm not sure what inspired that idea… I guess I thought it would be cool. And I'd like to say it is! It is cool! I also wanted to try a serif font (since most of my fonts are sans-serif), so I chose another web-safe font, Georgia.

The Calzone is a single page, not just because of the [Single File Philosophy](https://single-file.netlify.app/), but also because I don't want to have so many pages on my website that it becomes annoying (for me)[^3]. The CSS is also in said page, embedded in the <code>\<head></code> of the HTML.

I couldn't figure out how to get the navigation to work on mobile, so I decided to remove it after a certain width. It's one page, anyway, so it's not like it's unnavigable if I do that.

Like with my UTAU zone, it basically needs no media queries to make it mobile-compatible.

The side class thing is completely copied and pasted from my UTAU zone, which I know is bad practice. I'll probably fix it eventually by putting the class in its own little .css file and then referencing it in both zones… but, ah, wouldn't that mean the CSS of The Calzone is no longer contained in one file…!? Maybe it's fine to violate [DRY](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself) one time.

Since it's an HTML file and not a markdown one, it's not possible to configure the "page last updated" and "site last updated" time (just Eleventy things), but this isn't a big deal for me. 

## That's all
I never know how to end posts. Hope you liked this one. If you like either of these layouts (or even my main one) you can steal the CSS and use it for your own website. I don't care. Like I said it's mostly semantic HTML so it'll work great out of the gate. Okay. Thanks. Bye

[^1]: According to my statistics, it's about 20% mobile/80% PC. Most Neocities users in general seem to be from PC (which makes sense), but in general, people mostly access the internet from their phone.

[^2]: I don't care about this *that* much, especially because my website doesn't (yet) show up on the Neocities activity feed, but I do care a little.

[^3]: Eventually, if the zone gets too large, I might make another page. But that's in the future, for Future Fire to deal with, not Right Now Fire.