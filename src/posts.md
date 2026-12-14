---
title: "Posts"
layout: "main.html"
date: git Last Modified
---
{% for post in collections.postsFolder %}
<p><a style="font-weight:700;font-family:Inter;" href="{{ post.url }}"> {{ post.data.title }}</a> 
  <br><span style="font-size:.95rem;"> {{ post.data.created.toLocaleString('en-US', {
    timeZone: "UTC",
		month:"long",
		day: "numeric",
		year:"numeric"
    }) }} 
  <span style="font-size:.85rem">(updated {{ post.date.toLocaleString('en-US', {
		month:"long",
		day: "numeric",
		year:"numeric"
    } )}}) </span>in {% set comma = joiner() %}{% for tag in post.data.tags %}{{comma()}} <a href="../../tags/{{ tag }}/">{{ tag }}</a>{%- endfor %}</span></p>
{% endfor %}