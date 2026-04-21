"use client";

import {
  Box,
  Flex,
  Grid,
  HStack,
  IconButton,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { FeaturesSection } from "@/components/features-section";

const navItems = ["Home", "About Us", "Online Coaching", "Resources"];

function HeroVisual() {
  return (
    <Box
      position="relative"
      minH={{ base: "360px", md: "470px", xl: "540px" }}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Text
        position="absolute"
        top={{ base: "auto", lg: "180px" }}
        left={{ base: "0", lg: "-228px" }}
        right={{ base: "0", lg: "auto" }}
        mt={{ base: "14px", lg: "0" }}
        textAlign="center"
        fontFamily="heading"
        fontSize={{ base: "clamp(3.8rem, 18vw, 5.7rem)", lg: "clamp(6rem, 10vw, 8.2rem)" }}
        lineHeight="0.86"
        letterSpacing="0.08em"
        color="rgba(250, 251, 255, 0.93)"
        textShadow="0 14px 26px rgba(3, 15, 48, 0.16)"
        pointerEvents="none"
        display={{ base: "none", md: "block" }}
        width={{ lg: "810px" }}
        zIndex="1"
      >
        HEALTH
      </Text>

      <Box
        position="absolute"
        inset={{ base: "28px 18px 40px", md: "34px 42px 48px", xl: "56px 72px 54px 56px" }}
        borderRadius={{ base: "24px", xl: "0" }}
        bg="linear-gradient(180deg, rgba(171, 200, 255, 0.42), rgba(107, 155, 233, 0.08))"
      />
      <Box
        position="absolute"
        top={{ base: "0", xl: "-16px" }}
        right={{ base: "16px", md: "64px", xl: "34px" }}
        w={{ base: "72px", sm: "54px", md: "104px" }}
        h={{ base: "360px", md: "424px", xl: "548px" }}
        bg="linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.03))"
        borderInline="1px solid rgba(255, 255, 255, 0.08)"
      />
      <Box
        position="absolute"
        top={{ base: "72px", md: "92px", xl: "130px" }}
        left={{ base: "50%", xl: "136px" }}
        transform={{ base: "translateX(-50%)", xl: "none" }}
        w={{ base: "210px", sm: "190px", xl: "246px" }}
        h={{ base: "210px", sm: "190px", xl: "246px" }}
        borderRadius="full"
        border="1px solid rgba(231, 238, 255, 0.18)"
      />
      <Box
        position="absolute"
        bottom={{ base: "46px", xl: "62px" }}
        left="50%"
        transform="translateX(-50%)"
        w={{ base: "150px", xl: "180px" }}
        h="34px"
        borderRadius="full"
        bg="rgba(5, 17, 49, 0.34)"
        filter="blur(16px)"
      />

      <Box position="relative" zIndex="2" w={{ base: "292px", xl: "392px" }}>
        <Image
          src="/athlete-silhouette.svg"
          alt=""
          width={520}
          height={660}
          priority
          style={{
            width: "100%",
            height: "auto",
            filter: "drop-shadow(0 28px 36px rgba(5, 18, 54, 0.24))",
          }}
        />
      </Box>
    </Box>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Box minH="100vh">
      <Box p={{ base: "0", md: "4px" }}>
        <Box
          position="relative"
          overflow="hidden"
          minH={{ base: "100vh", md: "calc(100vh - 8px)" }}
          maxW="1420px"
          mx="auto"
          borderWidth={{ base: "0", md: "2px" }}
          borderColor="rgba(174, 218, 255, 0.88)"
          bg="linear-gradient(135deg, #1048aa 0%, #3363c0 50%, #0e3a8e 100%)"
          boxShadow={{ md: "inset 0 0 0 1px rgba(255, 255, 255, 0.12)" }}
        >
          <Box
            position="absolute"
            inset="0"
            pointerEvents="none"
            bgImage="radial-gradient(circle at 75% 10%, rgba(255, 255, 255, 0.11), transparent 18%), radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05), transparent 24%)"
          />
          <Box
            position="absolute"
            top="0"
            right="0"
            zIndex="5"
            w={{ base: "0", sm: "84px", md: "122px" }}
            h={{ base: "0", sm: "116px", md: "168px" }}
            display={{ base: "none", sm: "block" }}
            bg="linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.03))"
            borderLeft="1px solid rgba(255, 255, 255, 0.08)"
          >
            <Box
              position="absolute"
              top="-10px"
              right="-8px"
              w={{ sm: "30px", md: "42px" }}
              h={{ sm: "72px", md: "98px" }}
              borderRadius="0 0 18px 18px"
              bg="linear-gradient(180deg, #f0ba90 0%, #cb8359 100%)"
              transform="rotate(10deg)"
            />
          </Box>

          <Flex
            position="relative"
            zIndex="6"
            align={{ base: "center", md: "flex-start" }}
            justify="space-between"
            gap="24px"
            px={{ base: "18px", md: "28px", xl: "44px" }}
            pt={{ base: "12px", md: "10px" }}
            wrap={{ base: "wrap", lg: "nowrap" }}
          >
            <BrandLogo />

            <IconButton
              aria-label="Toggle navigation"
              display={{ base: "inline-flex", md: "none" }}
              ml="auto"
              rounded="full"
              border="1px solid rgba(255, 255, 255, 0.22)"
              bg="rgba(255, 255, 255, 0.08)"
              color="white"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "X" : "≡"}
            </IconButton>

            <HStack
              gap="24px"
              ml="auto"
              display={{ base: "none", md: "flex" }}
              align="center"
            >
              {navItems.map((item) => (
                <Link
                  key={item}
                  as={NextLink}
                  href="#"
                  fontSize="0.68rem"
                  fontWeight="700"
                  color="rgba(248, 251, 255, 0.96)"
                >
                  {item}
                </Link>
              ))}
            </HStack>

            <Link
              as={NextLink}
              href="/signup"
              display={{ base: "none", md: "inline-flex" }}
              alignItems="center"
              justifyContent="center"
              gap="10px"
              minW="164px"
              px="22px"
              py="13px"
              rounded="full"
              bg="accent.400"
              color="#101727"
              fontSize="0.84rem"
              fontWeight="900"
              boxShadow="soft"
            >
              Register Now
              <Box as="span" aria-hidden="true">
                -&gt;
              </Box>
            </Link>

            <Box
              position="absolute"
              top="calc(100% + 12px)"
              left="18px"
              right="18px"
              zIndex="6"
              display={{ base: menuOpen ? "block" : "none", md: "none" }}
            >
              <Stack
                p="16px"
                gap="12px"
                border="1px solid rgba(255, 255, 255, 0.14)"
                borderRadius="24px"
                bg="rgba(11, 50, 127, 0.96)"
                boxShadow="0 18px 36px rgba(3, 14, 42, 0.22)"
              >
                {navItems.map((item) => (
                  <Link
                    key={item}
                    as={NextLink}
                    href="#"
                    py="10px"
                    fontSize="0.9rem"
                    color="white"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
                <Link
                  as={NextLink}
                  href="/signup"
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                  gap="10px"
                  w="full"
                  px="18px"
                  py="14px"
                  rounded="full"
                  bg="accent.400"
                  color="#101727"
                  fontSize="0.82rem"
                  fontWeight="900"
                  onClick={() => setMenuOpen(false)}
                >
                  Register Now
                  <Box as="span" aria-hidden="true">
                    -&gt;
                  </Box>
                </Link>
              </Stack>
            </Box>
          </Flex>

          <Grid
            position="relative"
            zIndex="2"
            templateColumns={{ base: "1fr", xl: "275px minmax(390px, 1fr) 132px" }}
            gap={{ base: "18px", xl: "0" }}
            alignItems="center"
            px={{ base: "18px", md: "24px", xl: "68px" }}
            pt={{ base: "18px", xl: "34px" }}
            pb={{ base: "108px", md: "112px" }}
          >
            <Box pt={{ base: "8px", xl: "92px" }} textAlign={{ base: "left", lg: "center", xl: "left" }}>
              <Text
                m="0 0 10px"
                maxW={{ base: "13ch", lg: "100%", xl: "13ch" }}
                mx={{ lg: "auto", xl: "0" }}
                fontSize={{ base: "0.98rem", xl: "0.84rem" }}
                lineHeight="1.18"
                color="rgba(236, 243, 255, 0.88)"
              >
                Transform Your Body, Optimize Your
              </Text>
              <Text
                display={{ base: "block", md: "none" }}
                mt="14px"
                fontFamily="heading"
                fontSize="clamp(3.8rem, 18vw, 5.7rem)"
                lineHeight="0.86"
                letterSpacing="0.08em"
                color="rgba(250, 251, 255, 0.93)"
              >
                HEALTH
              </Text>
              <Text
                maxW={{ base: "30ch", md: "38ch", xl: "18ch" }}
                mx={{ md: "auto", xl: "0" }}
                mt={{ base: "18px", xl: "146px" }}
                mb="26px"
                fontSize={{ base: "0.95rem", xl: "0.82rem" }}
                lineHeight={{ base: "1.7", xl: "1.75" }}
                color="rgba(236, 243, 255, 0.84)"
              >
                Struggling with hormones, gut health, weight management, or physique goals?
                Our evidence-based coaching delivers real, lasting results.
              </Text>
              <Link
                as={NextLink}
                href="/signin"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                gap="10px"
                w={{ base: "full", sm: "auto" }}
                px="18px"
                py="13px"
                rounded="full"
                bg="accent.400"
                color="#101727"
                fontSize="0.78rem"
                fontWeight="900"
                boxShadow="soft"
              >
                Become A Partner
                <Box as="span" aria-hidden="true">
                  -&gt;
                </Box>
              </Link>
            </Box>

            <HeroVisual />

            <Stack
              alignSelf={{ base: "start", xl: "end" }}
              justifySelf={{ base: "start", md: "center", xl: "stretch" }}
              direction={{ base: "row", xl: "column" }}
              align={{ base: "center", xl: "stretch" }}
              gap="10px"
              pb={{ xl: "150px" }}
              w={{ base: "full", xl: "auto" }}
            >
              <Stack gap="4px">
                <Text fontSize="0.92rem" lineHeight="1.2" fontWeight="700">
                  5,000+ Successful
                </Text>
                <Text fontSize="0.88rem" lineHeight="1.15" color="rgba(250, 251, 255, 0.94)">
                  Transformation
                </Text>
              </Stack>
              <Box
                w="34px"
                h="34px"
                rounded="full"
                overflow="hidden"
                border="2px solid rgba(255, 255, 255, 0.9)"
                bg="linear-gradient(180deg, #1d58bb 0%, #0c3d97 100%)"
              />
            </Stack>
          </Grid>

          <Box
            position={{ base: "relative", md: "absolute" }}
            right={{ md: "-48px", xl: "-110px" }}
            bottom={{ md: "38px" }}
            zIndex="4"
            width={{ base: "calc(100% + 40px)", sm: "calc(100% + 64px)", md: "min(88vw, 720px)", xl: "min(75vw, 760px)" }}
            ml={{ base: "-20px", sm: "-32px", md: "0" }}
            mt={{ base: "-2px", md: "0" }}
            transform={{ base: "rotate(-8deg)", md: "rotate(-23deg)" }}
            transformOrigin="right center"
            bg="#f4f2ed"
            boxShadow="0 18px 36px rgba(8, 20, 50, 0.18)"
          >
            <Flex
              align="center"
              justify={{ base: "flex-start", md: "space-around" }}
              gap={{ base: "18px", md: "26px" }}
              px={{ base: "18px", md: "20px" }}
              py={{ base: "15px", md: "17px" }}
              color="#232323"
              fontFamily="heading"
              fontSize={{ base: "0.92rem", md: "1.05rem" }}
              letterSpacing="0.03em"
              whiteSpace="nowrap"
              overflow="hidden"
            >
              <Text>Gym Website Design</Text>
              <Text color="#0f4cb0">{"//"}</Text>
              <Text>Gym Design</Text>
              <Text color="#0f4cb0">{"//"}</Text>
              <Text>Gym Website Design</Text>
              <Text color="#0f4cb0">{"//"}</Text>
              <Text>Gym Design</Text>
            </Flex>
          </Box>
        </Box>
      </Box>

      <FeaturesSection />
    </Box>
  );
}
