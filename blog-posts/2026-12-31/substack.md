# I would check your oldest welcome email before your next campaign

*A read of public support data for 12 design features in 13 inboxes, plus the code of 11 free templates, on 31 December 2026.*

![Grid of simple envelope shapes, about half filled in dark navy, a few in red and the rest left as empty outlines.](https://raw.githubusercontent.com/KaranSud/marketing-portfolio/main/blog-posts/2026-12-31/hero.jpg)

Hello,

Here is a question for the quiet week. When a subscriber opens one of your automated emails, how much of the design you approved is still there?

I like this question because nobody owns the answer. The designer signed off a picture. The marketer signed off a test send. The platform says "delivered". Somewhere between those three, a button lost its background and no report mentioned it.

So this letter is about a small piece of desk research that anyone can repeat. It uses two public files, some counting and no survey.

## The short answer

None of the 12 design features checked is fully supported in all 13 inboxes. Out of 156 combinations of feature and inbox, 72 have full support, which is 46%.

The second finding is about templates. Eleven free sample emails contain 28 images between them, and none of the 28 has a written description. Anyone who opens those emails with images off, or listens with a screen reader, gets nothing from the pictures.

Neither finding will shock an email developer. I think they should bother the rest of us, because marketers are the ones who ask for the custom font and the video.

## The evidence

The first file comes from Can I Email, a public reference on what each email app can display. It is available as a [data file on the npm registry](https://registry.npmjs.org/caniemail/2.0.2), and this copy was last updated on 13 May 2026.

Each number below is a count of inboxes, out of 13.

| Design request | Full | Partial | None | Main risk |
|---|---|---|---|---|
| Animated GIF | 12 | 1 | 0 | Classic Outlook does not animate it |
| SVG images | 10 | 2 | 1 | Gmail on the web does not show them |
| Background images | 9 | 3 | 1 | Classic Outlook drops them |
| Rounded corners | 9 | 3 | 1 | Classic Outlook squares them |
| Forms inside the email | 8 | 3 | 2 | Classic Outlook, Yahoo on iPhone |
| Drop shadows | 6 | 2 | 5 | Gmail on the web, all of Yahoo |
| Dark mode styles | 6 | 0 | 7 | All of Gmail, all of Yahoo |
| Gradients | 4 | 1 | 8 | All of Outlook, all of Yahoo |
| Mobile only styles | 2 | 10 | 1 | Classic Outlook ignores them |
| Custom web fonts | 2 | 1 | 10 | Gmail, Yahoo, most of Outlook |
| CSS animation | 2 | 0 | 11 | Everything except Apple Mail |
| Embedded video | 2 | 1 | 10 | Gmail, Yahoo, most of Outlook |

> 📊 Chart: Inbox support for each of the 12 design features, split into full, partial and none. [View interactive chart](https://raw.githubusercontent.com/KaranSud/marketing-portfolio/main/blog-posts/2026-12-31/chart1.html)

The 13 inboxes are Apple Mail on Mac and iPhone, Gmail in a browser and on both phone systems, five versions of Outlook, and three of Yahoo.

## The inbox you approve in is the kindest one

The same file covers 307 features in total, which lets you rank the inboxes themselves.

Apple Mail on a Mac fully supports 287 of them. Outlook on an iPhone supports 191. Gmail in a browser supports 154, and the Gmail phone apps drop to 111. Classic Outlook on Windows comes last with 59, or 19%.

> 📊 Chart: How many of 307 features each of the 13 inboxes fully supports. [View interactive chart](https://raw.githubusercontent.com/KaranSud/marketing-portfolio/main/blog-posts/2026-12-31/chart2.html)

Think about where your last test email was opened. If the answer is a Mac, you approved the version that almost everything works in. The person at a large company, reading in Windows Outlook, gets a design with square corners, no background image and no mobile styles.

The Gmail gap is the one I would act on first. It is easy to believe you have "checked Gmail" after looking at a browser tab. The phone app is a different and stricter place.

## What the free templates leave blank

The second file is [version 2.5.1 of Foundation for Emails](https://registry.npmjs.org/foundation-emails/2.5.1), an open source framework published in March 2026. It ships with 11 sample emails, including welcome, drip, order and password messages.

| What was checked | Result |
|---|---|
| Images with a written description | 0 of 28 |
| Images with an empty description | 16 of 28 |
| Images with no description field at all | 12 of 28 |
| Files that declare a language | 0 of 11 |
| Files with a labelled preheader | 0 of 11 |
| Files still titled "Title" | 11 of 11 |
| Files that mention unsubscribing | 8 of 11 |

I want to be fair to the authors. Starter files are meant to be finished by whoever downloads them, and the pictures are grey placeholders.

Still, look at what kind of gaps these are. Every one of them is invisible in a design review. You would never ship an email with a missing headline, because you would see the hole. You could ship one with seven undescribed images, which is exactly what the drip sample contains, and the whole team would call it finished.

## Why this is worse in a flow

A campaign has a date, and people look at it on that date. A flow has a start date and then silence.

Here is the arithmetic with made up inputs. Suppose 1,000 people join each month and receive four welcome emails. That is 48,000 sends a year. If 15% are opened somewhere that breaks the design, 7,200 emails go out damaged.

A campaign to 40,000 people with the same fault damages 6,000 emails, once. The small flow passes it within the year and then starts again in January.

Your own numbers will differ. The share that opens in classic Outlook could be tiny for a clothing brand and large for a firm that sells to banks. Your sending platform probably has a report on this, though privacy features make it a rough guide.

## What it means for your job

**If you run lifecycle or CRM,** your list of flows needs an owner and a check date beside each one. I would start with the oldest flow, because it has had the longest time to drift from your current brand.

**If you brief designers,** sort your requests by the "None" column. Zero or one means use it with a fallback. Two to seven means treat it as a bonus. Eight or more means the message cannot depend on it.

> 🗺 Infographic: The three bins, with the 12 features sorted into them. [View infographic](https://raw.githubusercontent.com/KaranSud/marketing-portfolio/main/blog-posts/2026-12-31/infographic.svg)

**If you design,** ask what happens when each effect fails. A gradient over a solid colour fails politely. White text over a missing background image fails completely.

**If you lead the team,** change the approval step. Ask for two screenshots with every new template, one from classic Outlook and one from the Gmail phone app with images turned off. That request takes one sentence, and it catches most of what is in this letter.

**If you write,** you own more of this than you might think. The image descriptions and the preheader are copy. They deserve the same care as the subject line, and they are often filled in by whoever built the email at the last minute.

## Where this could be wrong

The support data is uneven in age. Among these 12 features, the last recorded test dates run from September 2019 to April 2026, so some entries could be out of date.

A few "full" marks are generous. Video counts as supported in Outlook for Mac, but it only plays after a right click.

The count treats the 13 inboxes as equals, which they are not for any real list. The 12 features were also chosen by judgement, and an easier dozen would have scored better. A plain PNG image is supported in all 13.

The template check covers a single package. It says nothing about the templates in your own platform, and I would be curious to know how those compare.

## How to repeat it

1. Download version 2.0.2 of the caniemail package from the npm registry and open its data file.
2. For each feature, take the newest result listed for each inbox. The file marks them as yes, partial or no.
3. Count the three marks across the 13 inboxes.
4. Download version 2.5.1 of foundation-emails and open the 11 sample HTML files.
5. Search each file for image tags, description text, a language setting, a preheader and an unsubscribe link.

No email was sent to a live inbox for this. Reading the files gives you a map, and a test send to the inboxes your customers use is still the only proof.

If you try step five on your own templates, you will know within an hour whether you have a problem.

So here is my question for you. What is the oldest automated email your company still sends, and when did somebody last open it with images turned off?
