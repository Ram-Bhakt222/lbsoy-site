import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventFilterPage from "@/components/EventFilterPage";
import { EVENT_AREAS, eventsInArea, upcomingEvents } from "@/lib/events";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 300;
export const dynamicParams = false;

interface Props {
  params: Promise<{ area: string }>;
}

export const generateStaticParams = () => EVENT_AREAS.map((a) => ({ area: a.slug }));

async function load(params: Props["params"]) {
  const { area: slug } = await params;
  const area = EVENT_AREAS.find((a) => a.slug === slug);
  if (!area) notFound();
  return { ...area, path: `/events/in/${slug}`, events: eventsInArea(await upcomingEvents(), area.name) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, path, events } = await load(params);
  return buildMetadata({
    title: `Yoga & Wellness Events in ${name}`,
    description: `Upcoming yoga classes, workshops and wellness events in ${name}, with dates, times, venues and prices.`,
    path,
    noindex: events.length === 0,
  });
}

export default async function AreaEventsPage({ params }: Props) {
  const { name, path, events } = await load(params);
  return (
    <EventFilterPage
      title={`Yoga and wellness events in ${name}`}
      intro={`Upcoming classes, workshops and wellness events in ${name}. Open a listing for the meeting point, price and how to join.`}
      emptyText={`Nothing is listed in ${name} right now. See all upcoming events, or list your own class.`}
      path={path}
      events={events}
    />
  );
}
