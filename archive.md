---
layout: pagefind_archive
title: Archive Search
permalink: /archive
sitemap:
  exclude: 'yes'
---

<!-- markdownlint-disable MD033 -->

Enter text below to search back issues

<div id="pf2search"></div>

<br/><br/>

<ol class="archive-issue">
{% for post in site.newsletter_issues reversed %}
    {% include issue-parts.html issue=post %}<li><a href="{{ post.url | remove: '.html'}}">{{ post.title }}</a>{% if issue_rest and issue_rest != "" %} - {{ issue_rest }}{% endif %}</li>
{% endfor %}
</ol>
