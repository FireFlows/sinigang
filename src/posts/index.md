---
title: "Posts"
layout: "main.html"
date: git Last Modified
eleventyExcludeFromCollections: true
---
{% for post in collections.postsFolder %}
<p><span style="font-family:monospace;font-size:1rem;color:var(--bq);margin-right:1rem;">{{ post.data.created.toLocaleString('en-US', {
	timeZone: "UTC",
	month:"short",
	day: "2-digit",
	year:"numeric"})}}</span><a style="font-weight:700;" href="{{ post.url }}">{{ post.data.title }}</a></span> <span style="font-size:.75rem;color:var(--bq);">(updated {{ post.date.toLocaleString('en-US', {
		month:"short",
		day: "2-digit",
		year:"numeric"
    } )}})</span></p>
{% endfor %}