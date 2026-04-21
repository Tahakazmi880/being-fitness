import { Box, Grid, HStack, Input, Stack, Switch, Text } from "@chakra-ui/react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { ProfileSettingsForm } from "@/components/profile-settings-form";
import { getCurrentUser } from "@/lib/auth";

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/signin");
  }

  return (
    <DashboardShell active="profile">
      <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr 1fr" }} gap="16px">
        <Stack gap="16px">
          <SectionCard>
            <HStack gap="12px" mb="5">
              <Box rounded="14px" overflow="hidden" w="62px" h="62px" bg="#eef2f7" position="relative">
                <Image
                  src={user.profilePicture || "/hero-athlete.png"}
                  alt="Profile"
                  fill
                  unoptimized
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <Stack gap="1">
                <Text color="#111827" fontSize="14px" fontWeight="800">{user.name}</Text>
                <Box px="10px" py="6px" rounded="8px" bg="#ef4444" color="white" w="fit-content" fontSize="10px" fontWeight="700">
                  @{user.username}
                </Box>
              </Stack>
            </HStack>
            <Grid templateColumns="repeat(3, 1fr)" gap="10px" mb="5">
              {[`${user.weightKg ?? 0} kg`, `${user.heightCm ?? 0} cm`, user.birthDate ? `${new Date().getFullYear() - new Date(user.birthDate).getFullYear()} years` : "N/A"].map((item) => (
                <Box key={item} rounded="12px" bg="#f8fafc" p="10px" textAlign="center">
                  <Text color="#111827" fontSize="11px" fontWeight="700">{item}</Text>
                </Box>
              ))}
            </Grid>
            <Stack gap="10px">
              {[
                ["Name", user.name],
                ["Gender", user.gender || "Not set"],
                ["Date of birth", user.birthDate ? new Date(user.birthDate).toLocaleDateString() : "Not set"],
                ["Height", user.heightCm ? `${user.heightCm} cm` : "Not set"],
                ["Weight", user.weightKg ? `${user.weightKg} kg` : "Not set"],
                ["Email", user.email],
              ].map(([name, value]) => (
                <Box key={String(name)} display="flex" justifyContent="space-between" borderBottom="1px solid #f1f5f9" pb="10px">
                  <Text color="#6b7280" fontSize="11px">{name}</Text>
                  <Text color="#111827" fontSize="11px" fontWeight="700">{value}</Text>
                </Box>
              ))}
            </Stack>
          </SectionCard>

          <SectionCard bg="#ffedd5">
            <Text color="#111827" fontSize="24px">💌</Text>
            <Text color="#111827" fontSize="18px" fontWeight="800" mt="2">Subscribe to Our Newsletter</Text>
            <Text color="#9a6a63" fontSize="11px" mt="2" mb="4">Subscribe to receive exclusive content and special offers.</Text>
            <Input placeholder="Enter Your Email" bg="white" borderColor="#fed7aa" mb="4" defaultValue={user.email} />
          </SectionCard>
        </Stack>

        <Stack gap="16px">
          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Account</Text>
            <ProfileSettingsForm
              initialData={{
                name: user.name,
                username: user.username,
                email: user.email,
                profilePicture: user.profilePicture,
                bio: user.bio,
                gender: user.gender,
                heightCm: user.heightCm,
                weightKg: user.weightKg,
                birthDate: user.birthDate ? new Date(user.birthDate).toISOString() : "",
              }}
            />
          </SectionCard>
        </Stack>

        <Stack gap="16px">
          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Settings</Text>
            <Stack gap="12px">
              {["Notification", "Pin Lock", "Apple Health"].map((item) => (
                <HStack key={item} justify="space-between">
                  <Text color="#6b7280" fontSize="11px">{item}</Text>
                  <Switch.Root checked>
                    <Switch.HiddenInput />
                    <Switch.Control bg="#ef4444" />
                  </Switch.Root>
                </HStack>
              ))}
              <HStack justify="space-between">
                <Text color="#6b7280" fontSize="11px">Dark Mode</Text>
                <Switch.Root>
                  <Switch.HiddenInput />
                  <Switch.Control />
                </Switch.Root>
              </HStack>
              <Text color="#6b7280" fontSize="11px">Contacts Support</Text>
            </Stack>
          </SectionCard>

          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Music Provider</Text>
            <Stack gap="10px">
              {["Spotify", "Apple Music"].map((item) => (
                <Box key={item} display="flex" justifyContent="space-between" borderBottom="1px solid #f1f5f9" pb="10px">
                  <Text color="#6b7280" fontSize="11px">{item}</Text>
                </Box>
              ))}
            </Stack>
          </SectionCard>

          <SectionCard bg="#fef3c7">
            <Text color="#111827" fontSize="28px">🏆</Text>
            <Text color="#111827" fontSize="18px" fontWeight="800" mt="2">Fitness Star</Text>
            <Text color="#9a6a63" fontSize="11px" mt="2">Get an award for your calorie-burning journey.</Text>
          </SectionCard>
        </Stack>
      </Grid>
    </DashboardShell>
  );
}
