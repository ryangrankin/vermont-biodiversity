
"use client";

import PhotoCredit from "@/app/components/PhotoCredit";
import { photoCredits } from "@/data/photoCredits";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  recommendations,
  individualAnimals,
  individualPlants,
  dashboardContent,
  HOBBIES,
  surveyQuestions,
} from "@/data/studentContent";

type SurveyAnswers = Record<string, string | string[]>;

type LearnMoreItem = {
  type: string;
  id: string;
  label: string;
};

type NamedSource = {
  name: string;
  url: string;
};

type CommunityRecommendation = {
  id: string;
  title: string | null;
  description: string;
  interests: string[] | null;
  months: number[] | null;
  requires_lawn: boolean | null;
  requires_garden: boolean | null;
  information_url: string | null;
};

type DisplayRecommendation = {
  id: string;
  title: string;
  description: string;
  whyItMatters?: string;
  interests: string[];
  months: number[];
  requiresLawn: boolean;
  requiresGarden: boolean;
  learnMoreLinks: LearnMoreItem[];
  sources: NamedSource[];
};

type ProgressRow = {
  id: string;
  recommendation_id: string;
  status: "completed" | "removed";
  activity_year: number;
  completed_at: string | null;
};



function normalizeInterest(interest: string): string | null {
  const normalized = interest.trim().toLowerCase();

  for (const [key, value] of Object.entries(HOBBIES)) {
    if (
      normalized === key.toLowerCase() ||
      normalized === value.toLowerCase()
    ) {
      return key;
    }
  }

  return null;
}

function matchesSurvey(
  tip: DisplayRecommendation,
  answers: SurveyAnswers,
  currentMonth: number
) {
  // Only show recommendations during relevant months.
  if (
    tip.months.length > 0 &&
    !tip.months.includes(currentMonth)
  ) {
    return false;
  }

  // Get the user's selected interests.
  const selectedInterests = Array.isArray(answers.interests)
    ? answers.interests
    : typeof answers.interests === "string"
      ? [answers.interests]
      : [];

  // Convert survey answers into short hobby names.
const currentOptions: readonly string[] =
  surveyQuestions.find(
    (question) => question.id === "interests"
  )?.options ?? [];

const validSelectedInterests = selectedInterests
  .filter((interest) => currentOptions.includes(interest))
  .map(normalizeInterest)
  .filter((interest): interest is string => interest !== null);
  // Convert recommendation interests into short hobby names.
  // Ignore unfinished placeholders such as "interest1".
  const recommendationInterests = tip.interests
    .map(normalizeInterest)
    .filter((interest): interest is string => interest !== null);

  // Hide recommendations without assigned interests.
  if (recommendationInterests.length === 0) {
    return false;
  }

  // Only show recommendations with a matching interest.
  return recommendationInterests.some((interest) =>
    validSelectedInterests.includes(interest)
  );
}



export default function DashboardPage() {
  const [answers, setAnswers] =
    useState<SurveyAnswers>({});

  const [loaded, setLoaded] = useState(false);
  const [userId, setUserId] =
    useState<string | null>(null);

  const [progress, setProgress] =
    useState<ProgressRow[]>([]);

  const [progressLoading, setProgressLoading] =
    useState(true);

  const [progressError, setProgressError] =
    useState("");

  const [savingId, setSavingId] =
    useState<string | null>(null);

  const [
    communityRecommendations,
    setCommunityRecommendations,
  ] = useState<CommunityRecommendation[]>([]);

  const [loadingCommunity, setLoadingCommunity] =
    useState(true);

  const [communityError, setCommunityError] =
    useState("");

  const [currentMonth, setCurrentMonth] = useState(0);
  const [currentYear, setCurrentYear] = useState(0);

  // Load survey answers and current date.
  useEffect(() => {
    const savedAnswers = localStorage.getItem(
      "biodiversitySurvey"
    );

    if (savedAnswers) {
      try {
        const parsed: unknown = JSON.parse(savedAnswers);

        if (
          parsed &&
          typeof parsed === "object" &&
          !Array.isArray(parsed)
        ) {
          setAnswers(parsed as SurveyAnswers);
        }
      } catch {
        setAnswers({});
      }
    }

    const now = new Date();

    setCurrentMonth(now.getMonth() + 1);
    setCurrentYear(now.getFullYear());
    setLoaded(true);
  }, []);

  // Load progress for the signed-in user.
  useEffect(() => {
    let cancelled = false;

    async function loadProgress() {
      setProgressLoading(true);
      setProgressError("");

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (cancelled) return;

      if (authError || !authData.user) {
        setUserId(null);
        setProgress([]);
        setProgressError(
          "Sign in to save and view your recommendation progress."
        );
        setProgressLoading(false);
        return;
      }

      setUserId(authData.user.id);

      const { data, error } = await supabase
        .from("recommendation_progress")
        .select(
          "id,recommendation_id,status,activity_year,completed_at"
        )
        .eq("user_id", authData.user.id)
        .order("completed_at", {
          ascending: false,
          nullsFirst: false,
        });

      if (cancelled) return;

      if (error) {
        setProgressError(
          `Unable to load your progress: ${error.message}`
        );
      } else {
        setProgress((data ?? []) as ProgressRow[]);
      }

      setProgressLoading(false);
    }

    void loadProgress();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load admin-approved recommendations.
  useEffect(() => {
    let cancelled = false;

    async function loadCommunityRecommendations() {
      try {
        const response = await fetch(
          "/api/approved-recommendations",
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error ||
              "Unable to load community recommendations."
          );
        }

        if (!cancelled) {
          setCommunityRecommendations(
            result.recommendations ?? []
          );
        }
      } catch (error) {
        if (!cancelled) {
          setCommunityError(
            error instanceof Error
              ? error.message
              : "Unable to load community recommendations."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingCommunity(false);
        }
      }
    }

    void loadCommunityRecommendations();

    return () => {
      cancelled = true;
    };
  }, []);

  // Convert built-in recommendations.
  const studentRecommendations: DisplayRecommendation[] =
    recommendations
      .filter(
        (tip) =>
          tip.title.trim() !== "" &&
          tip.description.trim() !== ""
      )
      .map((tip) => {
        const withLinks = tip as typeof tip & {
          learnMore?: LearnMoreItem;
          learnMoreLinks?: LearnMoreItem[];
          sources?: NamedSource[];
        };

        const links =
          Array.isArray(withLinks.learnMoreLinks) &&
          withLinks.learnMoreLinks.length > 0
            ? withLinks.learnMoreLinks
            : withLinks.learnMore
              ? [withLinks.learnMore]
              : [];

        return {
          id: `student-${tip.id}`,
          title: tip.title,
          description: tip.description,
          whyItMatters: tip.whyItMatters,
          interests: tip.interests ?? [],
          months: tip.months ?? [],
          requiresLawn: tip.requiresLawn ?? false,
          requiresGarden: tip.requiresGarden ?? false,
          learnMoreLinks: links,
          sources: withLinks.sources ?? [],
        };
      });

  // Convert approved community recommendations.
  const approvedRecommendations: DisplayRecommendation[] =
    communityRecommendations
      .filter(
        (tip) =>
          Boolean(tip.title?.trim()) &&
          Boolean(tip.description?.trim())
      )
      .map((tip) => ({
        id: `community-${tip.id}`,
        title: tip.title ?? "",
        description: tip.description,
        interests: tip.interests ?? [],
        months: tip.months ?? [],
        requiresLawn: tip.requires_lawn ?? false,
        requiresGarden: tip.requires_garden ?? false,
        learnMoreLinks: [],
        sources:
          tip.information_url &&
          /^https?:\/\//i.test(tip.information_url)
            ? [
                {
                  name: "Community Resource",
                  url: tip.information_url,
                },
              ]
            : [],
      }));

  const allRecommendations = [
    ...studentRecommendations,
    ...approvedRecommendations,
  ];

  // Hide completed or removed recommendations
  // for the current calendar year only.
  const hiddenIds = new Set(
    progress
      .filter(
        (item) => item.activity_year === currentYear
      )
      .map((item) => item.recommendation_id)
  );

  const matchedRecommendations =
    allRecommendations.filter(
      (tip) =>
        matchesSurvey(tip, answers, currentMonth) &&
        !hiddenIds.has(tip.id)
    );

  // Keep completion history across all years.
  const completedHistory = progress
    .filter(
      (item) =>
        item.status === "completed" &&
        item.completed_at
    )
    .sort(
      (a, b) =>
        new Date(b.completed_at!).getTime() -
        new Date(a.completed_at!).getTime()
    );

  // Save completed or removed status to Supabase.
  async function saveProgress(
    id: string,
    status: "completed" | "removed"
  ) {
    if (!userId || progressLoading || savingId) {
      return;
    }

    setSavingId(id);
    setProgressError("");

    const completedAt =
      status === "completed"
        ? new Date().toISOString()
        : null;

    const { data, error } = await supabase
      .from("recommendation_progress")
      .upsert(
        {
          user_id: userId,
          recommendation_id: id,
          status,
          activity_year: currentYear,
          completed_at: completedAt,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict:
            "user_id,recommendation_id,activity_year",
        }
      )
      .select(
        "id,recommendation_id,status,activity_year,completed_at"
      )
      .single();

    if (error) {
      setProgressError(
        `Unable to save your progress: ${error.message}`
      );
    } else {
      setProgress((previous) => [
        ...previous.filter(
          (item) =>
            !(
              item.recommendation_id === id &&
              item.activity_year === currentYear
            )
        ),
        data as ProgressRow,
      ]);
    }

    setSavingId(null);
  }


async function restoreRecommendation(id: string) {
  if (!userId || progressLoading || savingId) return;

  setSavingId(id);
  setProgressError("");

  const { error } = await supabase
    .from("recommendation_progress")
    .delete()
    .eq("user_id", userId)
    .eq("recommendation_id", id)
    .eq("activity_year", currentYear)
    .eq("status", "removed");

  if (error) {
    setProgressError(
      `Unable to restore recommendation: ${error.message}`
    );
  } else {
    setProgress((previous) =>
      previous.filter(
        (item) =>
          !(
            item.recommendation_id === id &&
            item.activity_year === currentYear &&
            item.status === "removed"
          )
      )
    );
  }

  setSavingId(null);
}


async function undoProgress(id: string) {
  if (!userId || progressLoading || savingId) return;

  setSavingId(id);
  setProgressError("");

  const { error } = await supabase
    .from("recommendation_progress")
    .delete()
    .eq("user_id", userId)
    .eq("recommendation_id", id)
    .eq("activity_year", currentYear);

  if (error) {
    setProgressError(
      `Unable to undo progress: ${error.message}`
    );
  } else {
    setProgress((previous) =>
      previous.filter(
        (item) =>
          !(
            item.recommendation_id === id &&
            item.activity_year === currentYear
          )
      )
    );
  }

  setSavingId(null);
}


  if (!loaded) {
    return (
      <main className="container dashboard-background">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="container dashboard-background">
      <section className="dashboard-header">
        <h1>Your Biodiversity Dashboard</h1>

        {dashboardContent.welcome && (
          <p>{dashboardContent.welcome}</p>
        )}

        <Link
          href="/survey"
          className="secondary-button"
        >
          Edit My Survey Answers
        </Link>
      </section>

      
      <section className="section">
        <div className="info-card">
          <div className="progress-counter">
            <strong>
              {progressLoading ? "..." : progressError ? "—" : completedHistory.length}
            </strong>
            <span>Completed Recommendations</span>
          </div>

          <Link
            href="/recommendations"
            className="secondary-button"
          >
            See Your Recommendations
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Explore More</h2>

        <div className="card-grid">
          <div className="info-card">
            <h3>Animals</h3>

            {dashboardContent.animalsDescription && (
              <p>
                {dashboardContent.animalsDescription}
              </p>
            )}

            <Link
              href="/animals"
              className="secondary-button"
            >
              Explore Animals →
            </Link>
          </div>

          <div className="info-card">
            <h3>Plants &amp; Gardens</h3>

            {dashboardContent.plantsDescription && (
              <p>
                {dashboardContent.plantsDescription}
              </p>
            )}

            <Link
              href="/plants"
              className="secondary-button"
            >
              Explore Plants &amp; Gardens →
            </Link>
          </div>

          <div className="info-card">
            <h3>Wildlife Sightings Gallery</h3>

            <p>
              Explore wildlife sightings shared by
              the community and approved by the
              LEGO Club!
            </p>

            <Link
              href="/gallery"
              className="secondary-button"
            >
              View Wildlife Gallery →
            </Link>
          </div>

<div className="info-card">
  <h3>Share a Wildlife Sighting</h3>

  <p>
    Spotted an animal or plant in Vermont?
    Share your wildlife photos or videos
    with the LEGO Club!
  </p>

  <Link
    href="/sightings"
    className="secondary-button"
  >
    Submit a Wildlife Sighting →
  </Link>
</div>

        </div>
      </section>
    <PhotoCredit {...photoCredits.homepage} />
    </main>
  );
}
