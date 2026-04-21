import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { User } from "@/models/User";
import { signUpSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = signUpSchema.parse(body);

    await connectToDatabase();

    const [existingEmail, existingUsername] = await Promise.all([
      User.findOne({ email: parsed.email.toLowerCase() }),
      User.findOne({ username: parsed.username.toLowerCase() }),
    ]);

    if (existingEmail) {
      return NextResponse.json({ message: "Email already exists" }, { status: 409 });
    }

    if (existingUsername) {
      return NextResponse.json({ message: "Username already exists" }, { status: 409 });
    }

    const passwordHash = await hashPassword(parsed.password);
    const user = await User.create({
      name: parsed.name,
      username: parsed.username.toLowerCase(),
      email: parsed.email.toLowerCase(),
      passwordHash,
      profilePicture: parsed.profilePicture ?? "",
    });

    await setSessionCookie({
      userId: user._id.toString(),
      email: user.email,
      username: user.username,
      name: user.name,
    });

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        username: user.username,
        email: user.email,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid signup data", error }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to create account" }, { status: 500 });
  }
}
