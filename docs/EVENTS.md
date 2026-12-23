# Events hub: operating guide

Last updated: 2026-12-22

The `/events` page is the school's Long Beach yoga and wellness calendar. It does three jobs: shows the school's authority as the local anchor, gives graduates and teachers a place to be found, and feeds search and answer engines with structured data. Every entry carries a city, so the same registry can serve other cities later.

## Three kinds of listing

| Host type (`hostType`) | Who runs it | Where it lives | Needs |
|---|---|---|---|
| `lbsoy` | The school | `lib/events.ts` | Verified date, time, venue, price |
| `graduate` / `partner` | A graduate or partner teacher | `lib/events.ts` | Same, plus `teacherSlug` or `organizerName` |
| `community` | Another Long Beach organizer | `lib/events.ts` | Same, plus `organizerName` and `externalUrl` |
| Ongoing class (not an Event) | City or studio running a weekly class | `lib/event-guide.ts` | Source URL, `endsOn`, what to confirm |

Teachers and organizers can also add their own listings (see "Listings sent in from the site"). Those live in Supabase, not in the code.

Dated entries in `lib/events.ts` become their own page with Event JSON-LD, so they need a real start time. If you only know the date range, use `lib/event-guide.ts` instead. Ongoing classes hide themselves after `endsOn`.

## Rules

1. Never invent a date, time, price or venue. If the source does not state it, leave it out and say what to confirm.
2. Community listings must name the organizer and link to the organizer's own page. The detail page then states the school is not the organizer.
3. Do not list an event that LBSOY has not agreed to host as if the school runs it. Use `hostType: "community"`.
4. Past events move out of "Upcoming" by themselves. Their pages stay indexed.
5. Record where each fact came from (listing URL, date checked) in the entry's `updatedAt` and in the PR description.

## Adding an event

```ts
"example-slug": {
  slug: "example-slug",
  title: "Sunrise Beach Yoga",
  summary: "One or two sentences for cards and the meta description.",
  description: "Paragraphs separated by a blank line.",
  startDate: "2027-02-07T08:00:00-08:00",
  endDate: "2027-02-07T09:00:00-08:00",
  category: "community-class",        // see CATEGORY_LABELS
  hostType: "community",              // lbsoy | graduate | partner | community
  organizerName: "Example Studio",
  organizerUrl: "https://example.com",
  externalUrl: "https://example.com/tickets",
  neighborhood: "Alamitos Beach",
  location: { name: "Alamitos Beach", city: "Long Beach", region: "CA", country: "US" },
  price: 0,                           // leave out if the organizer doesn't state it
  priceLabel: "Free",
  updatedAt: "2027-01-20",
},
```

## Listings sent in from the site

1. Someone fills in the form at `/events#submit-event`. It posts to `/api/events`, which checks it and saves it as pending.
2. Sign in at `/inbox`, check the listing against the organizer's page, and approve or decline it.
3. An approved listing appears on `/events` right away, with its own page, and on the weekend, free and neighborhood pages it fits. "Take down" in the inbox removes it.

A weekly class is one listing with one page. The page always shows the next date and drops out of "Upcoming" after the last one.

Contact messages and newsletter signups are in the same inbox. Anything that looks like spam is kept in its own section (rules in `lib/spam.ts`).

The data is in the `lbsoy` schema of the MYN Projects database in Supabase. The site needs `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in Vercel. To get emails about new items, also set `BREVO_API_KEY` and `NOTIFY_FROM_EMAIL`.

### Resetting the inbox passcode

Run this in the Supabase SQL editor with a long random code of your own, then open `/inbox/setup#<that code>`. The link works once.

```sql
update lbsoy.inbox_auth set setup_hash = encode(sha256('<long random code>'), 'hex');
```

## Weekly routine

- Review new listings in `/inbox` and add confirmed community events.
- Refresh or retire ongoing classes in `lib/event-guide.ts`.
- Publish a "Long Beach wellness this week" roundup with the tag `Long Beach Events`. The hub shows the four most recent.

## Later: other cities

Entries already carry `location.city`. Nearby cities already have pages under `/events/in/`; add more to `EVENT_AREAS` in `lib/events.ts`.
