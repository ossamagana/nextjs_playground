// API Route per singolo utente - BFF Layer
import {
  businessLogicService,
  userService,
} from "@nextjs-playground/api-layer";
import { NextRequest, NextResponse } from "next/server";

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/users/[id] - Ottiene un utente specifico
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { searchParams } = new URL(request.url);
    const includePosts = searchParams.get("includePosts") === "true";

    let response;
    if (includePosts) {
      // Usa business logic per ottenere utente con post
      response = await businessLogicService.getUserWithPosts(params.id);
    } else {
      response = await userService.getUserById(params.id);
    }

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "User not found" },
        { status: response.message?.includes("not found") ? 404 : 500 }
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

// PUT /api/users/[id] - Aggiorna un utente
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json();

    const response = await userService.updateUser(params.id, body);

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "Failed to update user" },
        { status: 400 }
      );
    }

    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

// DELETE /api/users/[id] - Elimina un utente
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const response = await userService.deleteUser(params.id);

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "Failed to delete user" },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: "User deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
