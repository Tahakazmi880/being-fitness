"use client";

import {
  Alert,
  Box,
  Button,
  Grid,
  Input,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ProfileFormProps = {
  initialData: {
    name: string;
    username: string;
    email: string;
    profilePicture?: string;
    bio?: string;
    gender?: string;
    heightCm?: number | null;
    weightKg?: number | null;
    birthDate?: string;
  };
};

export function ProfileSettingsForm({ initialData }: ProfileFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: initialData.name ?? "",
    username: initialData.username ?? "",
    email: initialData.email ?? "",
    profilePicture: initialData.profilePicture ?? "",
    bio: initialData.bio ?? "",
    gender: initialData.gender ?? "",
    heightCm: initialData.heightCm?.toString() ?? "",
    weightKg: initialData.weightKg?.toString() ?? "",
    birthDate: initialData.birthDate ? initialData.birthDate.slice(0, 10) : "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          heightCm: form.heightCm ? Number(form.heightCm) : null,
          weightKg: form.weightKg ? Number(form.weightKg) : null,
        }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile");
      }

      setMessage("Profile updated successfully.");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/signout", { method: "POST" });
    router.push("/signin");
    router.refresh();
  };

  return (
    <Stack gap="16px">
      {message ? (
        <Alert.Root status="success" rounded="12px" border="1px solid #bbf7d0" bg="#f0fdf4">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{message}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : null}

      {error ? (
        <Alert.Root status="error" rounded="12px" border="1px solid #fecaca" bg="#fff1f2">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{error}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : null}

      <Stack as="form" gap="14px" onSubmit={handleSubmit}>
        <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="12px">
          {[
            ["name", "Name", "text"],
            ["username", "Username", "text"],
            ["email", "Email", "email"],
            ["profilePicture", "Profile Image URL", "url"],
            ["gender", "Gender", "text"],
            ["birthDate", "Date of Birth", "date"],
            ["heightCm", "Height (cm)", "number"],
            ["weightKg", "Weight (kg)", "number"],
          ].map(([key, label, type]) => (
            <Box key={key}>
              <Text mb="8px" fontSize="12px" fontWeight="600" color="#111827">
                {label}
              </Text>
              <Input
                type={type}
                value={form[key as keyof typeof form]}
                onChange={(event) => handleChange(key as keyof typeof form, event.target.value)}
                bg="white"
                borderColor="#e5e7eb"
              />
            </Box>
          ))}
        </Grid>

        <Box>
          <Text mb="8px" fontSize="12px" fontWeight="600" color="#111827">
            Bio
          </Text>
          <Textarea
            value={form.bio}
            onChange={(event) => handleChange("bio", event.target.value)}
            bg="white"
            borderColor="#e5e7eb"
            minH="110px"
          />
        </Box>

        <Grid templateColumns={{ base: "1fr", sm: "1fr 1fr" }} gap="10px">
          <Button type="submit" bg="#ef4444" color="white" loading={loading}>
            Save Profile
          </Button>
          <Button type="button" variant="outline" borderColor="#fecaca" color="#ef4444" onClick={handleLogout}>
            Log out
          </Button>
        </Grid>
      </Stack>
    </Stack>
  );
}
