import { connection, NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { recommendations } from "@/data/studentContent";

export async function GET(request: NextRequest) {
  await connection();

  try {
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Not authenticated." },
        { status: 401 }
      );
    }

    const authClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );

    const { data: userData, error: authError } =
      await authClient.auth.getUser(authorization.slice(7));

    if (authError || !userData.user) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const { data: admin, error: adminError } =
      await supabaseAdmin
        .from("admin_users")
        .select("user_id")
        .eq("user_id", userData.user.id)
        .maybeSingle();

    if (adminError) {
      return NextResponse.json(
        { error: "Unable to verify administrator." },
        { status: 500 }
      );
    }

    if (!admin) {
      return NextResponse.json(
        { error: "Administrator access required." },
        { status: 403 }
      );
    }

    // Load recommendation progress in batches.
    const progress = [];
    const batchSize = 500;

    for (let offset = 0; ; offset += batchSize) {
      const { data, error } = await supabaseAdmin
        .from("recommendation_progress")
        .select("user_id, recommendation_id, status")
        .order("id", { ascending: true })
        .range(offset, offset + batchSize - 1);

      if (error) throw error;

      progress.push(...(data ?? []));

      if (!data || data.length < batchSize) break;
    }

    // Calculate community statistics.
    const completed = progress.filter(
      (item) => item.status === "completed"
    );

    const savedForLater = progress.filter(
      (item) => item.status === "removed"
    ).length;

    const participatingUsers = new Set(
      completed.map((item) => item.user_id)
    ).size;

    const averageCompletions =
      participatingUsers > 0
        ? Number(
            (completed.length / participatingUsers).toFixed(1)
          )
        : 0;

    // Match recommendation IDs to their titles.
    const titles = new Map<string, string>();

    recommendations.forEach((tip) => {
      titles.set(`student-${tip.id}`, tip.title);
    });

    const { data: communityIdeas, error: ideasError } =
      await supabaseAdmin
        .from("recommendation_ideas")
        .select("id, title")
        .eq("status", "approved");

    if (ideasError) throw ideasError;

    (communityIdeas ?? []).forEach((idea) => {
      titles.set(
        `community-${idea.id}`,
        idea.title || "Community Recommendation"
      );
    });

    // Count completions for each recommendation.
    const counts = new Map<string, number>();

    completed.forEach((item) => {
      counts.set(
        item.recommendation_id,
        (counts.get(item.recommendation_id) ?? 0) + 1
      );
    });

    const mostCompleted = Array.from(counts.entries())
      .map(([id, count]) => ({
        id,
        title: titles.get(id) || "Archived Recommendation",
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Return aggregate statistics only.
    return NextResponse.json(
      {
        totalCompleted: completed.length,
        participatingUsers,
        savedForLater,
        averageCompletions,
        mostCompleted,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("Recommendation statistics error:", error);

    return NextResponse.json(
      { error: "Unable to load recommendation statistics." },
      { status: 500 }
    );
  }
}