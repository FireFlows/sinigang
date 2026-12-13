// Thank you to https://squirrelz.xyz/ for letting me steal.
// Basically, all I did was change the timezones.
function getTime() {
    const now = new Date();

    const laFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        month: "long",
        day: "numeric",
        year: "numeric",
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