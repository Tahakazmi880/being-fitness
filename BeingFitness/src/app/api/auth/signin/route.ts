import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import { User } from "@/models/User";
import { signInSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = signInSchema.parse(body);

    await connectToDatabase();
    const user = await User.findOne({ email: parsed.email.toLowerCase() });

    if (!user) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    const isValid = await verifyPassword(parsed.password, user.passwordHash);

    if (!isValid) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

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
      return NextResponse.json({ message: "Invalid sign in data", error }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to sign in" }, { status: 500 });
  }
}
