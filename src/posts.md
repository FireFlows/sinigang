---
title: "Posts"
layout: "main.html"
---

I like to write. A lot. Here's a very small fraction of the things I have written. Listed in reverse chronological order. 

<ul>
{%- for x in collections.post | reverse -%}
  <li>
  <a href="{{ x.url }}"> {{ x.data.title }}</a> 
  <br> <span style="font-size:.9rem;"> {{ x.date.toDateString() }} {% set comma = joiner() %} {% for tag in x.data.tags -%}  {{comma()}} <a href="../../tags/{{ tag }}/">{{ tag }}</a>  {%- endfor %}</span>
</li>
{%- endfor %}

</ul>

