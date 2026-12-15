import Planner from "../components/Planner";
import PageHeader from "../components/PageHeader";

const cats = { buy: "Things I want to buy", books: "Books I want to read", places: "Places I want to visit", experiences: "Experiences I want to have", learn: "Things I want to learn", goals: "Personal goals" };

export default function Wishlist() {
  return (
    <>
      <PageHeader title="Little Things I Want" sub="Your personal planner of wants, wishes and someday-maybes." emoji="🎁" />
      <Planner endpoint="/wishlist" titleKey="item" categories={cats} placeholder="I want..." celebrate="Wish fulfilled! You deserve every bit of it. 🎀" empty="Nothing here yet. What are you dreaming of?" />
    </>
  );
}
