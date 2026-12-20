---
title: "Accessibility"
layout: "post.html"
created: 2026-07-26
date: git Last Modified
tags: 
    - webmastery
---
I like to browse personal websites on Neocities. But sometimes, when I click on a website, I'm shown a warning like:

> This website is not mobile-friendly and never will be. 

And it's great the warning is there, and I acknowledge that some websites can never be mobile-friendly no matter how hard someone tries. But the core feature of a website is its text, and (most)(personal) websites can become mobile accessible with just a few lines of code.

It really isn't as impossible as you might think. It's the same with accessibility in general: a global language attribute, alt text, and semantic HTML, are incredibly easy to add to your website. Websites are accessible by default!

Despite that fact, [most websites are not accessible to disabled users](https://webaim.org/projects/million/). I might be just a drop in the bucket, but I want to try my best to make the web a better place.

## Accessibility and me

I have ADHD, so it's extremely difficult for me to focus on one thing at a time. This problem is exacerbated when someone has 50 billion widgets on their website. 

Flashing images, moving things, popups (!? Please do not put popups on your website; aren't we all trying to escape from those here?), and autoplay are also huge distractions for me. Some of these are tolerable in *moderation* (e.g. I'm OK with a scrolling button wall or two), but many people overdo them.

My eyesight is also not that great; I have a hard time reading a lot of website text on Neocities because the contrast is poor or the font is too small or the font is not meant for body text.

### Disabling right-click

I'm making a whole subsection for this one because it pisses me off so bad. I like highlighting text while I read a page, because it helps me keep track of things (and helps me read low-contrast text *which you shouldn't have but I digress*). I cannot do this if people **disable right-click** (!!!). Please do not disable right click. Ever. Please do not bring up a different menu if you right click. Ever. 

If you're that paranoid about people stealing your layout, then honestly, you shouldn't be making websites. Most people who are looking into your code are simply curious about how you did something, and not trying to steal your website! 

Plus, when you create a website, you're inherently putting your code out to everyone. One reason why I love webdev stuff so much is that other people are much better at it than me, so I learn from examining their code. Coding is for the people; disabling right-click is unnecessary gatekeeping.

…which doesn't even work, BTW! If someone really wanted to steal your code, they could disable Javascript, use an extension to force-enable right-click, or simply press shift and right-click (at least on Firefox). Just accept people are going to be curious. 

Auugh, I saw a Neocities tutorial on YouTube earlier encouraging people to disable right-click, and it made me so mad. I should stop looking at things that make me mad. I don't even need a Neocities tutorial. 

### Accessibility and me: it's not just me! 

I don't expect everyone on the Indie Web to cater to me specifically, but I know it's not just me: many others have expressed their grievances with certain indieweb practices. By making your website inaccessible, you're turning away a lot of people who would otherwise love to read what you've written.

### And it's not just for disabled users, either
Making your website more accessible [makes it more pleasant for *all* users](https://www.w3.org/WAI/fundamentals/accessibility-intro/#what)!

## How my website is accessible
* all non-decorative images have alt text 
* colors tested for contrast 
    * with WebAIM's color contrast checker
    * my eyesight is also just not very good so the colors are also tested against my eyeballs
* language text set to "en-US" on all pages
* legible text at 200%+ zoom 
* minimal distractions
    * no flashing images
    * no popups
    * no autoplaying audio or videos
    * GIFs hidden under dropdown (and never flash [more than thrice in a second](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold))
* navigable using the tab and arrow keys
* responsive
* semantic HTML whenever possible
* skip to main content link

<h2 id="links">Links</h2>

* [Accessible Webmastery](https://accessible-webmastery.neocities.org/)
* [ADHD-Friendly Web Design](https://www.boia.org/blog/adhd-friendly-web-design-minimizing-distractions)
* [Atkinson Hyperlegible font](https://www.brailleinstitute.org/freefont/) (it's free!)
* [Basic Accessibility for IndieWeb](https://starryyeyes.neocities.org/tutorials/indieweb-accessibility)
* [beepbird's articles on accessibility](https://www.beepbird.net/articles/index.html)
* [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
* [How to meet WCAG (Quick Reference)](https://www.w3.org/WAI/WCAG22/quickref/)
* [Hyper Text Muck-up Language](https://mouseling.net/posts/2025-09-12-hypertextmuckup) (not mobile compatible)
* [Responsive CSS Tutorial](https://petrapixel.neocities.org/coding/responsive-tutorial)
* [Responsiveness resources](https://kalechips.net/responsive/resources)
* [Skip to content button](https://kalechips.net/projects/snippets/skip)
* [Ultimate Motherfucking Website — A Field Guide on Web Accessibility](https://theultimatemotherfuckingwebsite.com/)
* [WAVE Web Accessibility Evaluation Tool](https://wave.webaim.org/)
* [Your website needs to work on phones](https://blog.kalechips.net/post/2022-09-09-Responsiveness)