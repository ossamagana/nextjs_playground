// API Route per dashboard - BFF Layer
import { businessLogicService } from "@nextjs-playground/api-layer";
import { NextRequest, NextResponse } from "next/server";

// GET /api/dashboard - Ottiene le statistiche della dashboard
export async function GET(request: NextRequest) {
  try {
    const response = await businessLogicService.getDashboardStats();

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "Failed to fetch dashboard data" },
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
