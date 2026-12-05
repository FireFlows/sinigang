---
title: "Posts"
layout: "main.html"
date: git Last Modified
---

{%- for post in collections.post -%}
  <p>
  <a style="font-weight:500;" href="{{ post.url }}"> {{ post.data.title }}</a> 
  <br><span style="font-size:.95rem;"> {{ post.data.created.toLocaleDateString() }} 
  <span style="font-size:.85rem">(updated {{ post.date.toLocaleDateString()}}) </span>in {% set comma = joiner() %}{% for tag in post.data.tags %}{{comma()}} <a href="../../tags/{{ tag }}/">{{ tag }}</a>{%- endfor %}</span>
</p>
{%- endfor %}


