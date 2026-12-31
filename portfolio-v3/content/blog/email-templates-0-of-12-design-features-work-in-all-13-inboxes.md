---
title: "Email templates: 0 of 12 design features work in all 13 inboxes"
description: "Email templates break quietly in automated flows. Checking 12 design features across 13 inboxes shows only 46% of combinations are fully supported. See which."
date: "2026-12-31"
tags: ["email marketing", "email automation", "email design", "lifecycle marketing", "Outlook", "Gmail", "accessibility"]
author: "Karan Sud"
accent: "violet"
source: "blog-posts/2026-12-31"
---
*A check of 12 common design requests against public support data, plus a teardown of 11 free templates.*

![Grid of simple envelope shapes, about half filled in dark navy, a few in red and the rest left as empty outlines.](/blog/email-templates-0-of-12-design-features-work-in-all-13-inboxes/hero.jpg)

Which parts of an automated email's design actually survive the inbox? This check took 12 features a design brief might ask for, looked each one up across 13 versions of Apple Mail, Gmail, Outlook and Yahoo, and then opened 11 free templates to see what they ship with.

None of the 12 features is fully supported in all 13 inboxes, and none of the 28 images in those templates describes itself to a reader who cannot see it.

That matters more for automation than for campaigns. A broken newsletter goes out once and someone complains.

A broken welcome flow goes out every day, to the newest people on the list, and the dashboard still reports it as delivered.

## The count: 72 full passes out of 156

The support data comes from Can I Email, a public reference that records how email apps handle HTML and CSS.

It is packaged as an [open data file on the npm registry](https://registry.npmjs.org/caniemail/2.0.2), and the copy used here was last updated on 13 May 2026. It covers 307 features.

Twelve features across 13 inboxes gives 156 combinations. The file records full support in 72 of them, which is 46%. Another 27 are partial, and 57 are not supported at all.

| Design request and main risk | Full | Part | None |
|---|---|---|---|
| **Animated GIF.** Classic Outlook does not animate it | 12 | 1 | 0 |
| **SVG images.** Gmail on the web does not show them | 10 | 2 | 1 |
| **Background images.** Classic Outlook drops them | 9 | 3 | 1 |
| **Rounded corners.** Classic Outlook squares them | 9 | 3 | 1 |
| **Forms inside the email.** Classic Outlook, Yahoo on iPhone | 8 | 3 | 2 |
| **Drop shadows.** Gmail on the web, all of Yahoo | 6 | 2 | 5 |
| **Dark mode styles.** All of Gmail, all of Yahoo | 6 | 0 | 7 |
| **Gradients.** All of Outlook, all of Yahoo | 4 | 1 | 8 |
| **Mobile only styles.** Classic Outlook ignores them | 2 | 10 | 1 |
| **Custom web fonts.** Gmail, Yahoo, most of Outlook | 2 | 1 | 10 |
| **CSS animation.** Everything except Apple Mail | 2 | 0 | 11 |
| **Embedded video.** Gmail, Yahoo, most of Outlook | 2 | 1 | 10 |

*Sample: 12 features, 13 inbox versions, 156 combinations. Read on 31 December 2026 from the 13 May 2026 data file, using the newest result listed for each inbox. Limits are covered further down.*

<figure class="chart-embed">
  <iframe src="/blog/email-templates-0-of-12-design-features-work-in-all-13-inboxes/chart1.html" title="Email templates: 0 of 12 design features work in all 13 inboxes chart 1" loading="lazy" scrolling="no"></iframe>
</figure>

One note on fairness. These 12 were picked by judgement as things a design brief might ask for, and a different dozen would score differently. A plain PNG image passes in all 13.

## Classic Outlook fails nine of the twelve

The Windows desktop version of Outlook is the hardest inbox in the file. It fully supports one of the 12 requests, partly supports two and rejects nine.

Widen the view to [all 307 features in the same file](https://registry.npmjs.org/caniemail/-/caniemail-2.0.2.tgz) and the gap grows. Apple Mail on a Mac fully supports 287. Classic Outlook on Windows supports 59, or 19%.

<figure class="chart-embed">
  <iframe src="/blog/email-templates-0-of-12-design-features-work-in-all-13-inboxes/chart2.html" title="Email templates: 0 of 12 design features work in all 13 inboxes chart 2" loading="lazy" scrolling="no"></iframe>
</figure>

The more surprising row is Gmail. Its phone apps fully support 111 of the 307 features, well below the 154 recorded for Gmail in a browser. A template approved in a desktop browser tab has been checked in the kinder version of Gmail.

So the usual approval routine has a blind spot. Someone on a Mac sends a test to their own address, opens it in Apple Mail and signs it off. They have just viewed the email in the most forgiving inbox of the 13.

## Eleven free templates, zero described images

Support data tells you what an inbox will allow. It cannot tell you what the authors of email templates left out, so the second half of this check opened a real set.

Foundation for Emails is an open source framework, and [version 2.5.1](https://registry.npmjs.org/foundation-emails/2.5.1) was published in March 2026. [The package](https://registry.npmjs.org/foundation-emails/-/foundation-emails-2.5.1.tgz) includes 11 sample files with names any lifecycle marketer will recognise: welcome, drip, order, password, newsletter and so on.

| What was checked | Result across 11 files |
|---|---|
| Images with a written description | 0 of 28 |
| Images with an empty description | 16 of 28 |
| Images with no description field at all | 12 of 28 |
| Files that declare a language | 0 of 11 |
| Files with a labelled preheader | 0 of 11 |
| Files still titled "Title" | 11 of 11 |
| Files that mention unsubscribing | 8 of 11 |

*Sample: 11 HTML files in one package, read on 31 December 2026 by searching the code for each item.*

None of this is a scandal. These are starter files full of placeholder pictures, and the authors expect you to fill the gaps. An empty description is even correct for a purely decorative image.

The trouble is that the gaps are invisible. A missing headline gets noticed in review because there is a hole on the page.

A missing image description looks perfect to everyone in the meeting, then reaches a subscriber with images switched off as a blank rectangle where the offer used to be.

The drip file is the best example. It holds seven images and describes none of them. It is also the file most likely to be loaded into an automation tool, switched on and left alone.

## Why a flow deserves a stricter test than a campaign

A campaign has a date, and somebody looks at it on that date. A flow has a start date and no natural moment when anyone looks again.

I think most teams have their testing effort upside down for this reason. The quarterly launch email gets rounds of review, while the welcome series that greets every new subscriber was approved once by somebody who may have left.

The launch email had one chance to go wrong. The welcome series gets a fresh chance every morning.

There is also a difference in who is reading. Campaigns go to people who already know what you look like.

Flows go to people forming a first impression, or to people in the middle of a purchase, and those are the readers least likely to forgive a button that has vanished.

## The arithmetic of a small fault

Here is a worked example with invented inputs, so replace each one with your own. Say 1,000 people join a list each month, and the welcome flow sends four emails to each of them.

- **Sends per year:** 1,000 people x 4 emails x 12 months = 48,000.
- **Share opening in an inbox that breaks the design:** 15%, as an assumption.
- **Degraded emails per year:** 48,000 x 0.15 = 7,200.

Now take a single campaign to 40,000 people with the same fault. It produces 6,000 degraded emails once, and then it stops. The modest little flow does more damage within a year, and it carries on into the next one.

The inputs that matter are your own volume and your own inbox mix. Most sending platforms can show which apps your subscribers open in, although privacy features blur that report, so treat it as a rough guide.

If classic Outlook is 2% of your list, relax. If you sell to large companies and it is 30%, the nine failures above are your problem.

## Sort every request into three bins

You do not need to memorise a support table. Sort each design request by how many of the 13 inboxes give it no support at all, and the decision mostly makes itself.

![Email templates: 0 of 12 design features work in all 13 inboxes](/blog/email-templates-0-of-12-design-features-work-in-all-13-inboxes/infographic.svg)

**Use it, with a fallback (none in 0 or 1 inboxes).** GIFs, SVG images, background images, rounded corners and mobile only styles land here. Put the offer in the first frame of the GIF.

Set a solid colour behind every background image, so white text never ends up on white.

**Use it as a bonus (none in 2 to 7).** This bin holds forms, drop shadows and dark mode email styling.

The message has to work when they fail, so a form always needs a plain link beside it that opens the same questions on a web page.

**Keep it out of the message (none in 8 or more).** Gradients, custom fonts, CSS animation and embedded video belong here. A gradient over a solid colour is harmless.

A headline that only looks right in your brand font is a risk, and a video should be a still image linked to a page that plays it.

## Paste this into your next template brief

An email automation audit can be short if the brief already contains the rules. Copy this block, change what does not apply, and attach it to the ticket.

1. Every image has a written description, or is marked decorative on purpose.
2. The main button is real text on a coloured cell, never a picture of a button.
3. Every background image has a solid colour behind it with readable contrast.
4. The first frame of any GIF contains the full offer.
5. The preheader is written by a person and is different from the subject line.
6. The page title and language are filled in.
7. The unsubscribe link is present and goes somewhere real.
8. Test sends were opened in classic Outlook, the Gmail phone app and Apple Mail.
9. The flow has a named owner and a date for its next check.

Line nine is the one I would fight for.

The other eight describe a good email on the day it launches, and that last line is what keeps it good after a rebrand, a new product name or a change in how an inbox behaves.

## What this check cannot tell you

The support data has an age problem. Each entry carries a last test date, and among these 12 features those dates run from September 2019 to April 2026. Inboxes change, so an old result is a reason to run your own test send.

The file was read as published, and nothing here was sent to a live inbox.

A few of its full passes are also generous, such as video in Outlook for Mac, which plays only after a right click. Counting inboxes treats all 13 as equal too, and your subscribers are not spread that evenly.

The teardown covers one package from one framework, so it says nothing about the templates inside your own platform.

That is a good reason to run the same seven checks on them. Email client support will keep shifting, and the habit of checking is worth more than any single table.

If you only have an hour this week, spend it on the oldest flow you have.

Send it to yourself, turn images off, open it in the least forgiving inbox your customers use, and read what is left. Most email templates are judged on their best day, and your subscribers meet them on every other one.
