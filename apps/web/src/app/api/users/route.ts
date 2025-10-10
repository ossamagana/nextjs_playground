// API Route per gli utenti - BFF Layer
import {
  businessLogicService,
  userService,
} from "@nextjs-playground/api-layer";
import { NextRequest, NextResponse } from "next/server";

// GET /api/users - Ottiene tutti gli utenti
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get("role");

    let response;
    if (role) {
      response = await userService.getUsersByRole(role);
    } else {
      response = await userService.getAllUsers();
    }

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "Failed to fetch users" },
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

// POST /api/users - Crea un nuovo utente
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Usa il business logic service per validazione
    const response = await businessLogicService.createUserWithValidation(body);

    if (!response.success) {
      return NextResponse.json(
        { error: response.message || "Failed to create user" },
        { status: 400 }
      );
    }

    return NextResponse.json(response.data, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
