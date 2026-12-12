---
title: "Home"
layout: "main.html"
date: git Last Modified
---

## Welcome

Hello! <span aria-hidden="true">(づ ◕‿◕ )づ **♡**</span> My name is **Fire** and I like websites so much that I decided to create my own!

### Quick about me
* 19 years old
* they
* USA
* My current time: **<span id="local-time-main"></span>**
  * <span id="local-time-extra"></span>

read more about me in [/about](/about), find out what I'm doing [/now](/now), or check out my [answers to 300+ questions](/tags/questions/)!

### Website features
* responsive and [accessible](posts/accessibility)
* [completely AI-free](posts/ai)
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

If you're into Vocaloid/UTAU, check out my [post on Ongentoro](/posts/ongentoro), my [post on DebitBit](/posts/debitbit), my [Calogado page](calogado), or, (of course,) my [UTAU subsite](/utau). ~~I'm realizing a lot of my site is very Vocaloid-specific. Sorry, sorry. I like it too much, okay? I can talk about other things too.~~

## status.cafe widget
<div id="statuscafe"><div id="statuscafe-username"></div><div id="statuscafe-content"></div></div>
<script src="https://status.cafe/current-status.js?name=fire" defer></script>

## Random Vocaloid song I like

<div style=" top: 0; left: 0; width: 560px; height: 315px" 
id='player'></div>
<br>
    <button onclick="shuff_list()">Shuffle again</button>


Plays a (randomized) song from my [playlist](https://www.youtube.com/playlist?list=PLFCCsWwB4Mxk).

## Song of the whenever

<iframe width="560" height="315" src="https://www.youtube.com/embed/54VQpXKK27s?si=s3bh3LzCT60WLFuR" title="YouTube video player"></iframe>

I also wanted to just pick out a song I like.

<script>

// Thank you to https://squirrelz.xyz/ for letting me steal.
// Basically, all I did was change the timezones.

function getTime() {
    const now = new Date();

    const laFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short'
    });

    const parts = laFormatter.formatToParts(now);

    let timeStr = "";
    let tzName = "";

    for (const p of parts) {
        if (p.type !== "timeZoneName") {
            timeStr += p.value;
        } else {
            tzName = p.value;
        }
    }

    const laTime = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
    const localTime = new Date();

    const diffMs = laTime - localTime;
    const diffHours = diffMs / (1000 * 60 * 60);

    let diffText = " ";

    if (Math.abs(diffHours) < 0.1) {
        diffText = "...we share a timezone!";
    } else {
        const rounded = Math.round(diffHours);
        if (rounded > 0) {
            diffText = `...${rounded}h ahead of you`;
        } else {
            diffText = `...${Math.abs(rounded)}h behind you`;
        }
    }

    document.getElementById("local-time-main").textContent = `${timeStr} ${tzName}`;
    document.getElementById("local-time-extra").innerHTML = diffText;
}

getTime();
setInterval(getTime, 20000);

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
