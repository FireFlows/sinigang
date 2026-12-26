---
title: "Home"
layout: "main.html"
date: git Last Modified
---

## Welcome

Hello! <span aria-hidden="true">(づ ◕‿◕ )づ **♡**</span> My name is **Fire** and I like websites so much that I decided to create my own!

### Website features
* responsive and [accessible](posts/accessibility)
* [completely AI-free](posts/ai)
* has *some* swearing and suggestive themes, but nothing beyond a teen ESRB rating
* uses Javascript for:
  * local time display (below)
  * some [webrings](stuff)
  * guestbook 
  * status.cafe (below)
  * choosing a random song from my Vocaloid playlist (below)

### Quick about me
* 19 / they / USA
* my current time: **<span id="local-time-main"></span>**
  * <span id="local-time-extra"></span> <noscript> [see on time.is](https://time.is/ET); enable Javascript for automatic updates </noscript>

read more about me in [/about](/about) or find out what I'm doing [/now](/now)!

## Latest posts

{% set mostRecent = collections.postsFolder | first %}
{% set top = 5 %}
{% for post in collections.postsFolder %}
  {# ensure that top does not exceed the length of the collection #}
  {% if (loop.index <= top) and (top <= loop.length) %}
    <p><span style="font-family:monospace;font-size:1rem;color:var(--bq);margin-right:1rem;">{{ post.data.created.toLocaleString('en-US', {
	timeZone: "UTC",
	month:"short",
	day: "2-digit",
	year:"numeric"})}}</span><a style="font-weight:700;" href="{{ post.url }}">{{ post.data.title }}</a></span> <span style="font-size:.75rem;color:var(--bq);"></p>
  {% endif %}
{% endfor %}


<div class="d-js-required">

## status.cafe widget

<div id="statuscafe"><div id="statuscafe-username"></div><div id="statuscafe-content"></div></div>

## Random Vocaloid song I like

<div style=" top: 0; left: 0; width: 560px; height: 315px" 
id='player'></div>
<br>
<button onclick="shuff_list()">Shuffle again</button>

Plays a (randomized) song from my [playlist](https://www.youtube.com/playlist?list=PLFCCsWwB4Mxk). Created using the [Responsive YouTube shuffled playlist player](https://codepen.io/jcb01/pen/ZEKpYgV). 

<script src="https://status.cafe/current-status.js?name=fire" defer></script>
<script src="/assets/js/index.js"></script>

</div>