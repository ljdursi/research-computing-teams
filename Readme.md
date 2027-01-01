# Research Computing Teams

The full text of the Research Computing Teams newsletter, by Jonathan Dursi, and the source for its website: **[www.researchcomputingteams.org](https://www.researchcomputingteams.org)**.

The newsletter is about managing teams that support research with computing, software and data: hiring, feedback, one-on-ones, strategy, working with researchers, and technology news for the people leading those teams. There are 188 issues, from January 2020 to March 2025.

## What's here

| Path | Contents |
|---|---|
| `_newsletter_issues/` | Every issue, one Markdown file each. The header gives the title, date, description and contents, and the `topic:` used to sort it on the archive page (topics are listed in `_data/topics.yml`). |
| `_interviews/` | Interviews with research computing leaders |
| `*.md` | The site's pages, including guides to hiring, becoming a manager and showing your team's impact |
| `assets/pdfs/` | Guides and slides, including a how-to on starting one-on-ones |
| `_layouts/`, `_includes/`, `assets/` | The site's templates, styles and images |

## Licence

Everything I've written here, including the newsletter, the guides (web pages, PDF and EPUB) and slides, and the site's own code, is released under [CC0 1.0](LICENSE). You can copy, adapt and reuse them for any purpose, including as training data for AI models, without asking. Credit isn't required, but a link to the site is appreciated.

CC0 doesn't cover material that belongs to other people: the website theme by [WebexTheme](https://themeforest.net/user/webextheme), third-party images, fonts and scripts, passages quoted from other sources, and the words of interviewees and people who gave testimonials.

The newsletter issues and guides, combined with Jonathan's Manager, Ph.D. newsletter and dursi.ca blog, are also published as a cleaned-up dataset on Hugging Face: [ljdursi/research-team-management-writing](https://huggingface.co/datasets/ljdursi/research-team-management-writing).

## Building the site

This is a [Jekyll](https://jekyllrb.com) site:

```
bundle install
bundle exec jekyll serve
```
