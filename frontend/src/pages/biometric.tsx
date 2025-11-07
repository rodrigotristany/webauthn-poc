import { Alert, AlertIcon, Box, Button, Flex, Heading, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { startRegistration, platformAuthenticatorIsAvailable } from "@simplewebauthn/browser";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { myfetch } from "./config";

export default function Biometric() {
    const [searchParams] = useSearchParams();
    const [message, setMessage] = useState("");
    const email = searchParams.get("email");
    const sessionId = searchParams.get("sessionId");

    const isInvalid = !email || email.trim() === "" || !sessionId || sessionId.trim() === "";

    const biometricRequest = async () => {
        try {
            if (isInvalid) {
                return;
            }

            const isAvailable = await platformAuthenticatorIsAvailable();
            if (!isAvailable) {
                setMessage("Platform authenticator is not available.");
                return;
            }

            const challenge = await myfetch("/register", { username: email });
            console.log("Challenge from server:", challenge);
            let signedChallenge = await startRegistration({ optionsJSON: challenge }).catch((error) => {
                setMessage(error);
                throw error;
            });

            const verification = await myfetch("/register/complete", signedChallenge);

            if (verification?.verified) {
                setMessage("Validating...");
                await myfetch("/webhook", { sessionId: sessionId, message: "Biometric authentication successful for " + email });
                setMessage("Success! You can close this window.");
            } else {
                setMessage(`<pre>${JSON.stringify(verification)}</pre>`);
            }
        } catch (err) {
            setMessage(err.message || "An unexpected error occurred.");
        }
    };

    return (
        <Box p={{ base: 4, md: 10 }}>
            <VStack spacing={6} align="start">
                <Heading size="xl">Biometric Verification</Heading>
                <Text fontSize="lg">
                    Welcome to the Biometric Verification section.
                </Text>

                {isInvalid ? (
                    <Alert status="error" rounded="2xl" shadow="sm" w="full">
                        <AlertIcon />
                        Missing or empty email/sessionId parameter in the URL.
                    </Alert>
                ) : (
                    <Box
                        bg={useColorModeValue("white", "gray.800")}
                        p={8}
                        rounded="2xl"
                        shadow="lg"
                        w={{ base: "100%", sm: "400px" }}
                    >
                        <VStack>
                            <Flex w="full" gap={4} pt={2}>
                                <Button colorScheme="teal" flex={1} onClick={biometricRequest}>
                                    Grant access
                                </Button>
                            </Flex>

                            <Box
                                w="full"
                                backgroundColor={"gray.100"}
                                minH="120px"
                                textAlign="center"
                                fontSize="sm"
                                mt={2}
                            >
                                {message}
                            </Box>
                        </VStack>
                    </Box>
                )}
            </VStack>
        </Box>
    );
}
