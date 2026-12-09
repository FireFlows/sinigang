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

{% set taglist = collections[ tag ] | reverse  %}

{% for post in taglist %}

  <p><a style="font-weight:500;" href="{{ post.url }}"> {{ post.data.title }}</a> 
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