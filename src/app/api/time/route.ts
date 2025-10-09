import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const timezone = searchParams.get("timezone") || "UTC";
  const format = searchParams.get("format") || "iso";

  const now = new Date();

  let timeData: any = {
    timestamp: now.getTime(),
    iso: now.toISOString(),
    utc: now.toUTCString(),
    local: now.toString(),
    timezone: timezone,
  };

  if (format === "detailed") {
    timeData = {
      ...timeData,
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
      hour: now.getHours(),
      minute: now.getMinutes(),
      second: now.getSeconds(),
      millisecond: now.getMilliseconds(),
      dayOfWeek: now.getDay(),
      dayOfYear: Math.floor(
        (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) /
          (1000 * 60 * 60 * 24)
      ),
    };
  }

  return NextResponse.json(timeData);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { timestamp, timezone } = body;

    if (!timestamp) {
      return NextResponse.json(
        { error: "Timestamp is required" },
        { status: 400 }
      );
    }

    const date = new Date(timestamp);

    if (isNaN(date.getTime())) {
      return NextResponse.json({ error: "Invalid timestamp" }, { status: 400 });
    }

    return NextResponse.json({
      timestamp: timestamp,
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toString(),
      timezone: timezone || "UTC",
      isValid: true,
    });
  } catch (error) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
