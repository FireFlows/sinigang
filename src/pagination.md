---
pagination:
  data: collections
  size: 1
  alias: tag
  filter: ['all', 'post',]
permalink: /tags/{{ tag }}/
date: git Last Modified
---
{% extends "base.html" %}
{% block content %}
<style>
main {
li {
    line-height:1.75rem;
}
}
</style>
<h1>Tagged "{{ tag }}"</h1>
<ul>
{% set taglist = collections[ tag ] %}
{% for post in taglist | reverse %}
  <li><a style="font-weight:500;" href="{{ post.url }}"> {{ post.data.title }}</a> 
  <br><span style="font-size:.95rem;"> {{ post.data.created.toUTCString() }} 
  <span style="font-size:.85rem">(updated {{ post.date }}) </span>in {% set comma = joiner() %}{% for tag in post.data.tags %}{{comma()}} <a href="../../tags/{{ tag }}/">{{ tag }}</a>{%- endfor %}</span>
  </li>
{% endfor %}
</ul>
{% endblock %}