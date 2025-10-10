// API Route per analytics utente - BFF Layer
import { businessLogicService } from "@nextjs-playground/api-layer";
import { NextRequest, NextResponse } from "next/server";

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/users/[id]/analytics - Ottiene analytics per un utente
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const response = await businessLogicService.getUserAnalytics(params.id);

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "Failed to fetch user analytics" },
        { status: 500 }
      );
    }

    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
