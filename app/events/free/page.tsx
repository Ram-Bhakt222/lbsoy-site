import type { Metadata } from "next";
import EventFilterPage from "@/components/EventFilterPage";
import { eventsAreFree, upcomingEvents } from "@/lib/events";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/events/free";
const load = async () => (await upcomingEvents()).filter(eventsAreFree);

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Free Yoga & Wellness Events in Long Beach",
    description:
      "Free and donation-based yoga classes and wellness events in Long Beach, California, with dates, times and venues.",
    path: PATH,
    noindex: (await load()).length === 0,
  });
}

export default async function FreeEventsPage() {
  return (
    <EventFilterPage
      title="Free yoga and wellness events in Long Beach"
      intro="Upcoming classes and events that are free or donation-based. Check each listing for what to bring and how to join."
      emptyText="No free events are listed right now. See all upcoming events, or list your own free class."
      path={PATH}
      events={await load()}
    />
  );
}
