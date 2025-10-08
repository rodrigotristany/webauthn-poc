import {
    Box,
    Button,
    Flex,
    Heading,
    Input,
    VStack,
    Text,
    useColorModeValue,
} from "@chakra-ui/react";
import { startRegistration } from "@simplewebauthn/browser";
import { useState } from "react";

async function myfetch(url, payload) {
    return await fetch("https://sgtlxnqd-3000.brs.devtunnels.ms" + url, {
        method: "POST",
        body: JSON.stringify(payload),
        credentials: "include",
        headers: { "Content-Type": "application/json" },
    }).then((res) => res.json());
}

export default function WelcomePage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async () => {
        try {
            const isUserVerifying = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
            if (!isUserVerifying) {
                setMessage("No biometric authenticator available.");
                return;
            }

            if (!email) {
                setMessage("Please enter your email.");
                return;
            }

            setMessage("Starting authentication...");
            const challenge = await myfetch("/register", { username: email });
            console.log("Challenge from server:", challenge);
            let signedChallenge = await startRegistration(challenge).catch((error) => {
                setMessage(error);
                throw error;
            });

            const verification = await myfetch("/register/complete", signedChallenge);

            if (verification?.verified) {
                setMessage("Success!");
            } else {
                setMessage(`<pre>${JSON.stringify(verification)}</pre>`);
            }
        } catch (err: any) {
            setMessage(err.message || "An unexpected error occurred.");
        }
    };

    return (
        <Flex
            minH="100vh"
            align="center"
            justify="center"
            bg={useColorModeValue("gray.50", "gray.900")}
            px={4}
        >
            <Box
                bg={useColorModeValue("white", "gray.800")}
                p={8}
                rounded="2xl"
                shadow="lg"
                w={{ base: "100%", sm: "400px" }}
            >
                <VStack spacing={6}>
                    <Heading size="lg" textAlign="center">
                        Welcome
                    </Heading>

                    <Text color={useColorModeValue("gray.600", "gray.300")} fontSize="md" textAlign="center">
                        Sign in to continue or create a new account.
                    </Text>

                    <Input
                        placeholder="Email"
                        type="email"
                        variant="filled"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        focusBorderColor="teal.400"
                    />

                    <Flex w="full" gap={4} pt={2}>
                        <Button colorScheme="teal" flex={1} onClick={handleLogin}>
                            Login
                        </Button>
                        <Button variant="outline" colorScheme="teal" flex={1}>
                            Register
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
        </Flex>
    );
}
