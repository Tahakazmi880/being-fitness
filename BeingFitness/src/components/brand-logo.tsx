import { Box, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { useEffect, useState } from "react";

type BrandLogoProps = {
  href?: string;
  width?: number; // Kept for compatibility but unused
  height?: number; // Kept for compatibility but unused
};

export function BrandLogo({ href = "/" }: BrandLogoProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes glow {
            0% {
              text-shadow: 0 0 10px rgba(255,255,255,0.4), 0 0 20px rgba(107,155,233,0.4), 0 0 30px rgba(107,155,233,0.3);
              transform: scale(1);
            }
            100% {
              text-shadow: 0 0 15px rgba(255,255,255,0.8), 0 0 30px rgba(171,200,255,0.7), 0 0 40px rgba(171,200,255,0.6);
              transform: scale(1.02);
            }
          }
        `}
      </style>
      <NextLink href={href}>
        <Box display="inline-flex" alignItems="center">
          <Text
            as="span"
            fontWeight="900"
            fontSize="2rem"
            letterSpacing="-0.02em"
            fontFamily="heading"
            color="white"
            style={{
              animation: mounted ? "glow 3s ease-in-out infinite alternate" : "none",
              textShadow: "0 0 10px rgba(255, 255, 255, 0.5), 0 0 20px rgba(107, 155, 233, 0.5)",
            }}
          >
            being<Box as="span" color="accent.400" mx="1px">Fitness</Box>
          </Text>
        </Box>
      </NextLink>
    </>
  );
}
