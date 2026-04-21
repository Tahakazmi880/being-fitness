import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import { updateProfileSchema } from "@/lib/validators";

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      id: user._id.toString(),
      name: user.name,
      username: user.username,
      email: user.email,
      profilePicture: user.profilePicture,
      bio: user.bio,
      gender: user.gender,
      heightCm: user.heightCm,
      weightKg: user.weightKg,
      birthDate: user.birthDate,
    },
  });
}

export async function PATCH(request: Request) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = updateProfileSchema.parse(body);

    await connectToDatabase();

    if (parsed.email.toLowerCase() !== currentUser.email) {
      const existingEmail = await User.findOne({ email: parsed.email.toLowerCase() });
      if (existingEmail) {
        return NextResponse.json({ message: "Email already exists" }, { status: 409 });
      }
    }

    if (parsed.username.toLowerCase() !== currentUser.username) {
      const existingUsername = await User.findOne({ username: parsed.username.toLowerCase() });
      if (existingUsername) {
        return NextResponse.json({ message: "Username already exists" }, { status: 409 });
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      currentUser._id,
      {
        name: parsed.name,
        username: parsed.username.toLowerCase(),
        email: parsed.email.toLowerCase(),
        profilePicture: parsed.profilePicture,
        bio: parsed.bio,
        gender: parsed.gender,
        heightCm: parsed.heightCm,
        weightKg: parsed.weightKg,
        birthDate: parsed.birthDate ? new Date(parsed.birthDate) : null,
      },
      { new: true },
    ).lean();

    return NextResponse.json({
      user: {
        id: updatedUser?._id.toString(),
        name: updatedUser?.name,
        username: updatedUser?.username,
        email: updatedUser?.email,
        profilePicture: updatedUser?.profilePicture,
        bio: updatedUser?.bio,
        gender: updatedUser?.gender,
        heightCm: updatedUser?.heightCm,
        weightKg: updatedUser?.weightKg,
        birthDate: updatedUser?.birthDate,
      },
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      return NextResponse.json({ message: "Invalid profile data", error }, { status: 400 });
    }

    return NextResponse.json({ message: "Unable to update profile" }, { status: 500 });
  }
}
