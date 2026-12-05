---
title: "Home"
layout: "main.html"
---

## Introduction

Hi! My name is Fire and I like websites so much I made my own. Please make yourself at home.

My website:
* is responsive, mobile-friendly, and [accessible](posts/accessibility.html)
* contains some swearing and suggestive themes, but nothing beyond a teen ESRB rating
* is run by an adult (me!)
* uses Javascript to:
  * display "site last updated" and "page last updated" time in the footer <span class="nomobile">and local time in the sidebar</span>
  * display the status.cafe widget
  * display some webrings
  * switch themes (light/dark)
  * operate the guestbook
  * choose a random song from my Vocaloid playlist (below)
* [uses 0.20g of CO2/view](https://www.websitecarbon.com/website/sinigang-neocities-org/)

If you're interested in keeping up with website updates, you can [subscribe to my RSS feed](feed.xml) or [follow me on Neocities](https://neocities.org/site/sinigang).

## Now

I cleaned my room. Also remind me when I finish The Message From Deep Space to look up Akers x Bautista fanart

December 2nd, 2026

<span class="d-js-required">

## status.cafe widget
<div id="statuscafe"><div id="statuscafe-username"></div><div id="statuscafe-content"></div></div>

## Random song from my Vocaloid playlist

<div style=" top: 0; left: 0; width: 95%; height: 53.5vh" 
id='player'></div>
<br>
    <button onclick="shuff_list()">Shuffle again</button>
  </div>

Plays a (randomized) song from my [playlist](https://www.youtube.com/playlist?list=PLFCCsWwB4Mxk). The playlist starts shuffled, but you can always click "shuffle again."

</span>

<script>
  
/* 
This is not my code; I'm not good at Javascript.
 I found it after a very long time searching 
for something that would work. Here is a link to the code 
and the Stack Overflow exchange I found it from:
// https://codepen.io/jcb01/pen/ZEKpYgV 
// https://stackoverflow.com/a/66088633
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
      autoplay: 1,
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
