import EventTicker from "./EventTicker";
import { getCollection } from "@/lib/cms/server";

/** Server wrapper: loads the events so the ticker is already in the page when it arrives */
export default async function EventTickerSection() {
  return <EventTicker docs={await getCollection("events")} />;
}
