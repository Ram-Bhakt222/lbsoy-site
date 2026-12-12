# Events hub: operating guide

Last updated: 2026-12-12

The `/events` page is the school's Long Beach yoga and wellness calendar. It does three jobs: shows the school's authority as the local anchor, gives graduates and teachers a place to be found, and feeds search and answer engines with structured data. Every entry carries a city, so the same registry can serve other cities later.

## Three kinds of listing

| Host type (`hostType`) | Who runs it | Where it lives | Needs |
|---|---|---|---|
| `lbsoy` | The school | `lib/events.ts` | Verified date, time, venue, price |
| `graduate` / `partner` | A graduate or partner teacher | `lib/events.ts` | Same, plus `teacherSlug` or `organizerName` |
| `community` | Another Long Beach organizer | `lib/events.ts` | Same, plus `organizerName` and `externalUrl` |
| Ongoing class (not an Event) | City or studio running a weekly class | `lib/event-guide.ts` | Source URL, `endsOn`, what to confirm |

Dated entries in `lib/events.ts` become their own page with Event JSON-LD, so they need a real start time. If you only know the date range, use `lib/event-guide.ts` instead. Ongoing classes hide themselves after `endsOn`.

## Rules

1. Never invent a date, time, price or venue. If the source does not state it, leave it out and say what to confirm.
2. Community listings must name the organizer and link to the organizer's own page. The detail page then states the school is not the organizer.
3. Do not list an event that LBSOY has not agreed to host as if the school runs it. Use `hostType: "community"`.
4. Once an event has happened, set `isPast: true`. The page stays indexed.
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
  price: 0,
  priceLabel: "Free",
  updatedAt: "2027-01-20",
},
```

## Where submissions go

The form on `/events#submit-event` posts to `/api/lead` with `source: "event-submit"` and `interest: "event-listing"`. The route forwards it to GoHighLevel through `GHL_LEAD_WEBHOOK_URL` (falls back to `GHL_NEWSLETTER_WEBHOOK_URL`). The webhook must be set in Vercel for the form to deliver; without it the form tells the visitor to email the school. A hidden honeypot field drops bot submissions.

Nothing is published automatically. Review each submission, verify it against the organizer's page, add the entry, and reply to the submitter.

## Weekly routine

- Add confirmed events and set past ones to `isPast: true`.
- Refresh or retire ongoing classes in `lib/event-guide.ts`.
- Publish a "Long Beach wellness this week" roundup with the tag `Long Beach Events`. The hub shows the four most recent.

## Later: other cities

Entries already carry `location.city`. `upcomingEventsInCity(city)` is ready for a city page. Add `/events/[city]` routes only when there is a second city with real listings.
