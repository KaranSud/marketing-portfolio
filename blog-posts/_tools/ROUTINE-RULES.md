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

## 4. Write for each platform (Karan, 29 December 2026)
The site article stays in article.md. Paragraphs: median 35 words or fewer. The first 3 sentences give the question,
what was done and the finding. No trend preamble. Analyst figures are context, at most a third of the evidence, and
the piece carries one table that did not exist before, with sample size, date, method and limits (never invented).

Instead of x-thread.txt, and instead of the old substack.md copy, write two native versions of the same research:
- x-article.md: title of 5 to 10 words, sentence case, naming a concrete job, tool, company or number. First 2 lines:
  the result, then how it was found. 1,000 to 1,800 words, median paragraph 25 words or fewer, none above 50,
  4 to 8 subheads, one bookmarkable list or table in the first half. Direct instructions. Ends with one action for Monday.
- substack.md: a letter from one marketer to peers. Title says what was found or what the reader can now do; the
  subtitle gives the true sample and date. 1,500 to 2,500 words, a subhead every 250 to 400 words. Order: the question,
  the finding, evidence table, what it means per role, limits, method. Ends with one question the reader can answer
  from their own job.
