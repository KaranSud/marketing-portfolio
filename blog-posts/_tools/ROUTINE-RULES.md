# Rules for the blog routine (override the routine prompt where they differ)

Set by Karan, 29 December 2026, after broken graphics and unchecked numbers reached the live site.

## 1. Do not publish what you could not check
- Open every primary source page you cite (WebFetch or curl). A search snippet is not a check.
- If any cited page cannot be opened, drop that claim. If fewer than 4 claims survive, do NOT push to main.
  Push the draft to a branch named drafts/YYYY-MM-DD instead and say in your summary which hosts were blocked.
- This replaces "Never abort the run".

## 2. Graphics
- Infographic: at least 24px between text and any box edge, 16px between text blocks. Plan widths before placing
  text: a line needs about 0.62 x font size x characters. Break lines early; a box holds (width - 48) / (0.62 x size)
  characters per line. Body text 14px or larger. No text over lines, circles or header bar edges.
- Run `python3 blog-posts/_tools/check_graphic.py blog-posts/YYYY-MM-DD/infographic.svg`. It must report 0 problems.
  Two attempts to fix. If it still fails, or it prints NO BROWSER, delete infographic.svg and the
  [INFOGRAPHIC HERE] marker. No graphic is better than a broken one.
- Charts: white background, no label collisions, legend visible.

## 3. Writing
- Never write planning sentences into the article ("This post argues that", "In this post I will").
- Never claim experience on Karan's behalf ("every team I talk to", "I have watched this"). Opinions are fine.
- Do not reuse a statistic that appears in any post from the last 60 days (grep blog-posts/*/article.md).
- Each article needs one thing a reader cannot get from the source press releases: a worked example with
  arithmetic, a teardown of a real public page, or a template they can copy.
