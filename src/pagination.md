---
pagination:
  data: collections
  size: 1
  alias: tag
  filter: ['all', 'postsFolder']
permalink: /tags/{{ tag }}/
date: git Last Modified
eleventyComputed:
  title: 'Tagged "{{ tag }}"'
---
{% extends "base.html" %}
{% block content %}
<h1> {{ title }} </h1>
{% for post in collections[tag] | reverse %}
  <p><a style="font-weight:600;" href="{{ post.url }}"> {{ post.data.title }}</a> 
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
    } )}}) </span>in {% set comma = joiner() %}{% for tag in post.data.tags %}{{comma()}} <a href="../../tags/{{ tag }}/">{{ tag }}</a>{%- endfor %}</span>
  </p>
{% endfor %}
{% endblock %}

<!-- 

for post in collections.postsFolder:
if post.data.tag contains [tag]
something like that?

https://stackoverflow.com/questions/65523507/how-to-check-in-nunjucks-if-an-array-contains-another-array-value-with-eleventy
https://openlab.bmcc.cuny.edu/mmp-350-sp24/collections-in-eleventy/
https://mozilla.github.io/nunjucks/templating.html
https://www.11ty.dev/docs/collections-api/
>