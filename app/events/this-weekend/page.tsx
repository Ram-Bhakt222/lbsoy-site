import type { Metadata } from "next";
import EventFilterPage from "@/components/EventFilterPage";
import { eventsOnDates, upcomingEvents, weekendDates } from "@/lib/events";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/events/this-weekend";
const load = async () => eventsOnDates(await upcomingEvents(), weekendDates());

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Yoga & Wellness Events in Long Beach This Weekend",
    description:
      "Yoga classes, workshops and wellness events in Long Beach this weekend, Friday to Sunday, with times, venues and prices.",
    path: PATH,
    noindex: (await load()).length === 0,
  });
}

export default async function ThisWeekendPage() {
  const day = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric" });
  const dates = weekendDates();
  const range =
    dates.length === 1 ? day(dates[0]) : `${day(dates[0])} to ${day(dates[dates.length - 1])}`;
  return (
    <EventFilterPage
      title="Yoga and wellness events in Long Beach this weekend"
      intro={`What's on in Long Beach for ${range}. Open a listing for the meeting point, price and how to join.`}
      emptyText={`Nothing is listed yet for ${range}. See all upcoming events, or list your own class.`}
      path={PATH}
      events={await load()}
    />
  );
}
