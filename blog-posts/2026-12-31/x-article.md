# 12 email design features checked against 13 inboxes

None of 12 common email design features is fully supported in all 13 versions of Apple Mail, Gmail, Outlook and Yahoo.

The counts come from the open Can I Email data file, updated 13 May 2026, plus a read through the code of 11 free templates.

Across 156 combinations of feature and inbox, 72 are fully supported. That is 46%.

If you run automated flows, this matters more than it does for campaigns. A broken newsletter goes out once. A broken welcome email goes out every day, and your dashboard still calls it delivered.

## Bookmark this table

Each number is a count of inboxes out of 13.

| Feature | Full | Partial | None |
|---|---|---|---|
| Animated GIF | 12 | 1 | 0 |
| SVG images | 10 | 2 | 1 |
| Background images | 9 | 3 | 1 |
| Rounded corners | 9 | 3 | 1 |
| Forms inside the email | 8 | 3 | 2 |
| Drop shadows | 6 | 2 | 5 |
| Dark mode styles | 6 | 0 | 7 |
| Gradients | 4 | 1 | 8 |
| Mobile only styles | 2 | 10 | 1 |
| Custom web fonts | 2 | 1 | 10 |
| Embedded video | 2 | 1 | 10 |
| CSS animation | 2 | 0 | 11 |

The source is this [public data file](https://registry.npmjs.org/caniemail/2.0.2), read on 31 December 2026. The 12 features were picked by judgement, so a different dozen would score differently.

## Stop approving emails in Apple Mail

Apple Mail on a Mac fully supports 287 of the 307 features in the file. It is the most forgiving inbox of the 13.

Classic Outlook on Windows supports 59. Of the 12 features above, it fully supports one and rejects nine.

Gmail has its own trap. In a browser it fully supports 154 features. In its phone apps, that falls to 111.

So the common approval routine hides the problem. You send a test to yourself, open it on a Mac, and see the best version anyone will ever see.

Do this instead. Open every test in three places:

- Classic Outlook on Windows.
- The Gmail app on a phone.
- Apple Mail, last.

If the offer and the button survive the first two, the third will be fine.

## Sort every design request into three bins

Look at the "None" column and count.

**None in 0 or 1 inboxes: use it, with a fallback.** This covers GIFs, SVG images, background images, rounded corners and mobile only styles.

Put the whole offer in the first frame of the GIF, because classic Outlook does not animate it. Put a solid colour behind every background image.

**None in 2 to 7 inboxes: use it as a bonus.** This covers forms, drop shadows and dark mode styles.

The email has to work without them. Put a plain link next to any form, so people can answer on a web page.

**None in 8 or more inboxes: keep the message away from it.** This covers gradients, custom fonts, video and CSS animation.

Use a still image that links to the video. Check that your headline still looks right in Arial.

## Check what your template left out

An inbox can only show what the template contains. So the second half of the check opened [Foundation for Emails 2.5.1](https://registry.npmjs.org/foundation-emails/2.5.1), an open source package with 11 sample files.

Here is what those 11 files contain:

- Images with a written description: 0 of 28.
- Files that declare a language: 0 of 11.
- Files with a labelled preheader: 0 of 11.
- Files still titled "Title": 11 of 11.
- Files that mention unsubscribing: 8 of 11.

To be fair, these are starter files. You are supposed to fill the gaps.

The problem is that nobody can see the gaps. A missing headline leaves a hole on the page. A missing image description looks perfect until someone opens the email with images turned off.

The drip sample has seven images and describes none of them. That is exactly the kind of file that gets loaded into a tool, switched on and forgotten.

## Do the arithmetic for your own flow

These inputs are invented, so swap in yours.

1. Take 1,000 new subscribers a month and four welcome emails each. That is 48,000 sends a year.
2. Assume 15% open in an inbox that breaks your design. That is 7,200 damaged emails a year.
3. Compare one campaign to 40,000 people with the same fault. That is 6,000 damaged emails, once.

The small flow does more damage inside a year, and it keeps going.

Your inbox mix decides how much to care. If classic Outlook is 2% of your list, relax. If you sell to large companies and it is 30%, start there.

## Paste these rules into your template brief

1. Every image has a written description, or is marked decorative on purpose.
2. The main button is real text on a coloured cell.
3. Every background image has a solid colour behind it.
4. The first GIF frame contains the full offer.
5. A person wrote the preheader, and it differs from the subject line.
6. The page title and language are filled in.
7. The unsubscribe link goes somewhere real.
8. Tests were opened in classic Outlook, the Gmail app and Apple Mail.
9. The flow has a named owner and a date for its next check.

I would fight hardest for the last one. The first eight describe a good email on launch day. The ninth keeps it good.

## Know the limits of this data

Some of the test results are old. Among these 12 features, the last test dates run from September 2019 to April 2026.

Nothing here was sent to a live inbox. The support counts were read from the file, and the template counts came from searching the code.

The template check covers one package. It cannot tell you what your own platform's templates contain, which is a good reason to look.

Your action for Monday: find the oldest automated email you still send. Send it to yourself, turn images off, open it in classic Outlook, and fix whatever disappeared.
