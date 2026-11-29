---
pagination:
  data: collections
  size: 1
  alias: tag
permalink: /tags/{{ tag }}/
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
  <li><a href="{{ post.url }}">{{ post.data.title }}</a>
  <br><span style="font-size:.9rem;"> {{ post.date.toDateString() }} </span>
  </li>
{% endfor %}
</ul>
{% endblock %}