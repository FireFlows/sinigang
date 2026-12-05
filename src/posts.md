---
title: "Posts"
layout: "main.html"
date: git Last Modified
---
<style>
main {
li {
    line-height:2rem;
}
}
</style>

I like to write. A lot. Here's a very small fraction of the things I have written. Listed in reverse chronological order (from last updated date). 

<ul>
{%- for post in collections.post  | reverse -%}
  <li>
  <a style="font-weight:500;" href="{{ post.url }}"> {{ post.data.title }}</a> 
  <br><span style="font-size:.95rem;"> {{ post.data.created.toLocaleDateString() }} 
  <span style="font-size:.85rem">(updated {{ post.date.toLocaleDateString()  }}) </span>in {% set comma = joiner() %}{% for tag in post.data.tags %}{{comma()}} <a href="../../tags/{{ tag }}/">{{ tag }}</a>{%- endfor %}</span>
</li>
{%- endfor %}

</ul>

