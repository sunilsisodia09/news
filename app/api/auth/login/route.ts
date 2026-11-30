
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Admin from "@/models/Admin";
import { createSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const loginSchema = z.object({
  username: z.string().trim().min(1).max(100),
  password: z.string().min(1).max(200),
});

function jsonResponse(
  body: Record<string, unknown>,
  status = 200
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  try {
    // 1. Check environment configuration
    const mongoUri = process.env.MONGODB_URI?.trim();
    const authSecret = process.env.AUTH_SECRET?.trim();

    if (!mongoUri) {
      console.error("Login: MONGODB_URI is missing.");

      return jsonResponse(
        {
          success: false,
          error: "Database configuration missing.",
        },
        500
      );
    }

    if (!authSecret || authSecret.length < 32) {
      console.error("Login: AUTH_SECRET is missing or invalid.");

      return jsonResponse(
        {
          success: false,
          error: "Authentication configuration is invalid.",
        },
        500
      );
    }

    // 2. Parse request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        {
          success: false,
          error: "Invalid request body.",
        },
        400
      );
    }

    // 3. Validate username and password
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return jsonResponse(
        {
          success: false,
          error: "à¤¯à¥‚à¤œà¤¼à¤°à¤¨à¥‡à¤® à¤”à¤° à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡ à¤¸à¤¹à¥€ à¤¤à¤°à¥€à¤•à¥‡ à¤¸à¥‡ à¤­à¤°à¥‡à¤‚à¥¤",
        },
        400
      );
    }

    const username = parsed.data.username.toLowerCase();
    const password = parsed.data.password;

    // 4. Connect MongoDB
    try {
      await connectDB();
    } catch (error) {
      console.error("Login: MongoDB connection failed:", error);

      return jsonResponse(
        {
          success: false,
          error: "Database connection failed. Please try again later.",
        },
        500
      );
    }

    // 5. Find admin account
    let admin;

    try {
      admin = await (Admin as any).findOne({
        username,
      }).exec();
    } catch (error) {
      console.error("Login: Admin lookup failed:", error);

      return jsonResponse(
        {
          success: false,
          error: "Admin database query failed.",
        },
        500
      );
    }

    if (!admin) {
      console.warn("Login rejected: Admin account not found.");

      return jsonResponse(
        {
          success: false,
          error: "à¤¯à¥‚à¤œà¤¼à¤°à¤¨à¥‡à¤® à¤¯à¤¾ à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡ à¤—à¤²à¤¤ à¤¹à¥ˆà¥¤",
        },
        401
      );
    }

    // 6. Verify stored password hash
    if (!admin.passwordHash) {
      console.error("Login: Admin passwordHash is missing.");

      return jsonResponse(
        {
          success: false,
          error: "Admin password is not configured correctly.",
        },
        500
      );
    }

    let passwordMatches = false;

    try {
      passwordMatches = await bcrypt.compare(
        password,
        admin.passwordHash
      );
    } catch (error) {
      console.error("Login: Password verification failed:", error);

      return jsonResponse(
        {
          success: false,
          error: "Password verification failed.",
        },
        500
      );
    }

    if (!passwordMatches) {
      console.warn("Login rejected: Password verification failed.");

      return jsonResponse(
        {
          success: false,
          error: "à¤¯à¥‚à¤œà¤¼à¤°à¤¨à¥‡à¤® à¤¯à¤¾ à¤ªà¤¾à¤¸à¤µà¤°à¥à¤¡ à¤—à¤²à¤¤ à¤¹à¥ˆà¥¤",
        },
        401
      );
    }

    // 7. Create admin session
    try {
      await createSession(String(admin._id));
    } catch (error) {
      console.error("Login: Session creation failed:", error);

      return jsonResponse(
        {
          success: false,
          error: "Admin session could not be created.",
        },
        500
      );
    }

    // 8. Successful login
    return jsonResponse({
      success: true,
      message: "à¤²à¥‰à¤—à¤¿à¤¨ à¤¸à¤«à¤² à¤¹à¥à¤†à¥¤",
    });
  } catch (error) {
    console.error("Unexpected login error:", error);

    return jsonResponse(
      {
        success: false,
        error: "Unexpected server error. Check server logs.",
      },
      500
    );
  }
}

