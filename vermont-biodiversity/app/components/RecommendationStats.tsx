"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Stats = {
  totalCompleted: number;
  participatingUsers: number;
  savedForLater: number;
  averageCompletions: number;
  mostCompleted: {
    id: string;
    title: string;
    count: number;
  }[];
};

export default function RecommendationStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const { data } = await supabase.auth.getSession();

        if (!data.session) {
          throw new Error("Please sign in again.");
        }

        const response = await fetch(
          "/api/admin/recommendation-stats",
          {
            headers: {
              Authorization: `Bearer ${data.session.access_token}`,
            },
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Unable to load statistics."
          );
        }

        if (!cancelled) setStats(result);
      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load statistics."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadStats();

    return () => {
      cancelled = true;
    };
  }, []);

  const metrics = stats
    ? [
        {
          label: "Completed Recommendations",
          value: stats.totalCompleted,
        },
        {
          label: "Participating Users",
          value: stats.participatingUsers,
        },
        {
          label: "Saved for Later",
          value: stats.savedForLater,
        },
        {
          label: "Completions per Participant",
          value: stats.averageCompletions,
        },
      ]
    : [];

  return (
    <section
      style={{
        marginBottom: 40,
        padding: 24,
        backgroundColor: "#f3f6f2",
        border: "1px solid #cddccd",
        borderRadius: 12,
        color: "#234d32",
      }}
    >
      <h2>Recommendation Statistics</h2>

      <p>
        See how our community is taking action to
        protect Vermont's biodiversity.
      </p>

      <p style={{ fontSize: 13, color: "#526653" }}>
        All-time, self-reported recommendation activity
      </p>

      {loading && <p>Loading statistics...</p>}

      {error && (
        <p role="alert" style={{ color: "#b91c1c" }}>
          {error}
        </p>
      )}

      {stats && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 12,
              marginTop: 20,
            }}
          >
            {metrics.map((metric) => (
              <div
                key={metric.label}
                style={{
                  backgroundColor: "#ffffff",
                  padding: 18,
                  borderRadius: 10,
                  textAlign: "center",
                  border: "1px solid #d5e3d5",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    fontSize: "2rem",
                    color: "#276749",
                  }}
                >
                  {metric.value}
                </strong>

                <span style={{ fontSize: 14 }}>
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: 28 }}>
            Most Completed Recommendations
          </h3>

          {stats.mostCompleted.length === 0 ? (
            <p>No completed recommendations yet.</p>
          ) : (
            stats.mostCompleted.map((item) => (
              <div
                key={item.id}
                style={{ marginBottom: 16 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    marginBottom: 6,
                  }}
                >
                  <span>{item.title}</span>
                  <strong>{item.count}</strong>
                </div>

                <div
                  style={{
                    backgroundColor: "#dce8dc",
                    height: 12,
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${
                        (item.count /
                          stats.mostCompleted[0].count) *
                        100
                      }%`,
                      height: "100%",
                      backgroundColor: "#53865c",
                      borderRadius: 8,
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </>
      )}
    </section>
  );
}