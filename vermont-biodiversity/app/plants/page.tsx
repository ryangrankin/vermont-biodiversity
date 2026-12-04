
import PhotoCredit from "@/app/components/PhotoCredit";
import { photoCredits } from "@/data/photoCredits";
import Link from "next/link";
import { plantCategories } from "../../data/studentContent";


const categoryPaths = [
  "pollinators",
  "helpful",
  "trees",
  "fungi",
];


export default function PlantsPage() {
  return (
    <main className="container plants-background">
      <Link href="/dashboard" className="back-link">
        ← Back to Dashboard
      </Link>

      <h1>Plants &amp; Fungi</h1>

      <p>
        Explore Vermont's native plants, trees, and fungi
        chosen by the LEGO Club.
      </p>

      <div className="info-grid">
        {plantCategories.map((category, index) => (
          <div className="info-card" key={index}>
            <h2>{category.title}</h2>

            <p>{category.description}</p>

            <Link
              href={`/plants/${categoryPaths[index]}`}
              className="secondary-button"
            >
              Explore Category →
            </Link>
          </div>
        ))}
      </div>
    <PhotoCredit {...photoCredits.plants} />
    </main>
  );
}
