---
title: "Accessibility"
layout: "post.html"
created: 2026-07-26
date: git Last Modified
tags: 
    - webmastery
---
Hi. I like to browse personal websites on Neocities. But sometimes, when I click on a website, I'm shown a warning like:

> This website is not mobile-friendly and never will be. 

And it's great the warning is there, and I acknowledge that some websites can never be mobile-friendly no matter how hard someone tries. But the core feature of a website is its text, and (most)(personal) websites can become mobile accessible with just a few lines of code.

It really isn't as impossible as you might think. It's the same with accessibility in general: a global language attribute, alt text, and semantic HTML, are incredibly easy to add to your website. Websites are accessible by default!

Despite that fact, [most websites are not accessible to disabled users](https://webaim.org/projects/million/). I might be just a drop in the bucket, but I want to try my best to make the web a better place.

I don't think every website has to look exactly like mine or anything (that would be very boring), but it makes me sad people don't even want to try a little bit in the accessiblity department.

## Accessibility and me

I have ADHD, so it's extremely difficult for me to focus on one thing at a time. This problem is exacerbated when someone has 50 billion widgets on their website. 

Flashing images, moving things, popups (!? Please do not put popups on your website; aren't we all trying to escape from those here?), and autoplay are also huge distractions for me. Some of these are tolerable in *moderation* (e.g. I'm OK with a scrolling button wall or two), but many people overdo them.

My eyesight is also not that great; I have a hard time reading a lot of website text on Neocities because the contrast is poor or the font is too small or the font is not meant for body text.

### Disabling right-click

I hate this. I guess it's not an accessibility issue moreso a usability issue but don't do this. LOL. I hate this so much I needed to give this its own section. Also it [could break assistive technologies](https://stackoverflow.com/a/32452929).

If you're that paranoid about people stealing your[^1] code, then you shouldn't be making websites. Most people who are looking into your code are simply curious about how you did something, and not trying to steal your layout in its entirety! 

Plus, when you create a website, you're inherently putting your code out to everyone. One reason why I love webdev stuff so much is because I can learn from examining others' code. Coding is for the people; disabling right-click is unnecessary gatekeeping.

…which doesn't even work, BTW! If someone really wanted to steal your code, they could disable Javascript, use an extension to force-enable right-click, or simply press shift and right-click (at least on Firefox). 

Auugh, I saw a Neocities tutorial on YouTube encouraging people to disable right-click, and it made me so mad. I should stop looking at things that make me mad. I don't even need a Neocities tutorial. 

### Accessibility and me: it's not just me! 

I don't expect everyone on the indie web to cater to me specifically, but I know it's not just me: many others have expressed their grievances with certain indie web practices. 

By making your website inaccessible, you're turning away a lot of people who would otherwise love to read what you've written.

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

## Website performance
is a part of accessibility, too, right? Many people don't have great Internet connections, for example. I've tried to make my website run smoothly by reducing the size of many images and not using (too much) Javascript.  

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

[^1]: Is the code even yours? Most people learn to code by stealing. I learned by stealing. Why are you trying to claim ownership over something you don't even own? I might make a post about my thoughts on "stealing" code later but perhaps that would be too negative. Hm. I think websites should be accessible, and making a website should also be accessible.