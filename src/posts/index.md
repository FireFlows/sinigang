---
title: "Posts"
layout: "main.html"
date: git Last Modified
eleventyExcludeFromCollections: true
---
{% for post in collections.postsFolder %}
<p><span style="font-family:monospace;font-size:.9rem;color:var(--bq);margin-right:.85rem;">{{ post.data.created.toLocaleString('en-US', {
	timeZone: "UTC",
	month:"short",
	day: "2-digit",
	year:"numeric"})}}</span><a style="font-weight:700;" href="{{ post.url }}">{{ post.data.title }}</a></span></p>
{% endfor %}