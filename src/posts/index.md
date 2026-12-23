---
title: "Posts"
layout: "main.html"
date: git Last Modified
eleventyExcludeFromCollections: true
---
{% for post in collections.postsFolder %}
<p><a style="font-weight:700;" href="{{ post.url }}"> {{ post.data.title }}</a> 
  <br><span style="font-size:.95rem;"> {{ post.data.created.toLocaleString('en-US', {
    timeZone: "UTC",
		month:"long",
		day: "numeric",
		year:"numeric"
    }) }} 
  <span style="font-size:.75rem">(updated {{ post.date.toLocaleString('en-US', {
		month:"long",
		day: "numeric",
		year:"numeric"
    } )}}) </span></span></p>
{% endfor %}