import Planner from "../components/Planner";
import PageHeader from "../components/PageHeader";

const cats = { travel: "Travel", books: "Books", career: "Career", growth: "Personal Growth", experiences: "Experiences", fun: "Fun", selfcare: "Self-care" };

export default function MyBucketList() {
  return (
    <>
      <PageHeader title="Things I Want to Do Before I Turn 26" sub="Small dreams, big dreams, all valid." emoji="🌈" />
      <Planner endpoint="/bucketlist" titleKey="title" categories={cats} withDates withProgress placeholder="Before I turn 26, I want to..." celebrate="Look at you making things happen! One more dream checked off. ✨" empty="Your bucket list is empty. Add your first dream!" />
    </>
  );
}
