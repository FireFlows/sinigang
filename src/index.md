---
title: "Home"
layout: "main.html"
date: git Last Modified
---

## Welcome

Hello! <span aria-hidden="true">(づ ◕‿◕ )づ **♡**</span> My name is Fire and I like websites so much that I decided to create my own! I hope you enjoy your stay.

### Website features
* responsive and [accessible](posts/accessibility)
* run by an adult
* [does not use artificial intelligence](posts/ai)
* has *some* swearing and suggestive themes, but nothing beyond a teen ESRB rating
* [uses 0.14g of CO2/view](https://www.websitecarbon.com/website/sinigang-neocities-org/)
* uses Javascript for:
  * local time display
  * some [webrings](stuff)
  * switching themes (light/dark)
  * guestbook 
  * status.cafe (below)
  * choosing a random song from my Vocaloid playlist (below)

## Points of interest

If you're interested in learning more about me, check out [my answers to 300+ questions](/tags/questions/) or my [/now page](/now).

If you're into Vocaloid/UTAU, check out [my post on Ongentoro](/posts/ongentoro), [my post on DebitBit](/posts/debitbit), my [Calogado page](calogado), or, (of course,) my [UTAU subsite](/utau). ~~I'm realizing a lot of my site is very Vocaloid-specific. Sorry, sorry. I like it too much, okay? I can talk about other things too.~~

<span class="d-js-required">

## status.cafe widget
<div id="statuscafe"><div id="statuscafe-username"></div><div id="statuscafe-content"></div></div>


## Random Vocaloid song I like

<div style=" top: 0; left: 0; width: 560px; height: 315px" 
id='player'></div>
<br>
    <button onclick="shuff_list()">Shuffle again</button>
  </div>

Plays a (randomized) song from my [playlist](https://www.youtube.com/playlist?list=PLFCCsWwB4Mxk).

</span>

## Song of the whenever

<iframe width="560" height="315" src="https://www.youtube.com/embed/54VQpXKK27s?si=s3bh3LzCT60WLFuR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

I also wanted to just pick out a song I like.

<script>
/* 

This is not my code; I'm not good at Javascript.
 I found it after a very long time searching 
for something that would work. Here is a link to the code 
and the Stack Overflow exchange I found it from:
https://codepen.io/jcb01/pen/ZEKpYgV 
https://stackoverflow.com/a/66088633

*/ 

//your playlist here
var plist = "PLFCCsWwB4Mxk";

// 2. This code loads the IFrame Player API code asynchronously.
var tag = document.createElement("script");

tag.src = "https://www.youtube.com/iframe_api";

var firstScriptTag = document.getElementsByTagName("script")[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// 3. This function creates an <iframe> (and YouTube player)
//    after the API code downloads.
var player;

function onYouTubeIframeAPIReady() {
  player = new YT.Player("player", {
    playerVars: {
      autoplay: 0,
      enablejsapi: 1,
      loop: 1,
      controls: 1,
      showinfo: 1,
      modestbranding: 1,
      listType: "playlist",
      list: plist
    },

    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange
    }
  });
}

// 4. The API will call this function when the video player is ready.

function onPlayerReady(event) {
  shuff_list(); /*disable this line if you not want it to be shuffled onload*/
  player.stopVideo(); //autoplay off doesnt work with some browsers this allows you to embed multpile players on same page not starting all at once
}

function onPlayerStateChange(event) {
  const player = event.target;
}
// 5. very simple YT shuffle command.
function shuff_list() {
  player.setShuffle(true);
  // starts at first video in the new list sequence. index 0
  player.playVideoAt(0);
}
</script>
<script src="https://status.cafe/current-status.js?name=fire" defer></script>
