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
import { useEffect, useState } from "react";
import { SERVER_BASE_URL, WS_URL } from "./config";

async function myfetch(url, payload) {
    return await fetch(SERVER_BASE_URL + url, {
        method: "POST",
        body: JSON.stringify(payload),
        credentials: "include",
        headers: { "Content-Type": "application/json" },
    }).then((res) => res.json());
}

export default function WelcomeDesktop() {
    const [sessionId, setSessionId] = useState();
    const [done, setDone] = useState(false);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("navigator.userAgent: " + navigator.userAgent);

    useEffect(() => {
        fetch(SERVER_BASE_URL + "/session", { method: "POST" })
            .then(r => r.json())
            .then(d => setSessionId(d.sessionId))
            .catch(e => setMessage("Error creating session: " + e.message));
    }, []);

    useEffect(() => {
        if (!sessionId) return;
        const ws = new WebSocket(`${WS_URL}?sessionId=${sessionId}`);
        ws.onmessage = e => {
            const msg = JSON.parse(e.data);
            if (msg.event === "done") {
                setDone(true);
                setMessage(msg.message || "Process completed.");
                ws.close();
            }
        };
        return () => ws.close();
    }, [sessionId]);

    const handleLogin = async () => {
        try {
            if (!email) {
                setMessage("Please enter your email.");
                return;
            }

            setMessage("Starting authentication...");
            //const challenge = await myfetch("/register", { username: email });
            openQRModal(email, sessionId);
            // console.log("Challenge from server:", challenge);
            // let signedChallenge = await startRegistration(challenge).catch((error) => {
            //     setMessage(error);
            //     throw error;
            // });

            // const verification = await myfetch("/register/complete", signedChallenge);

            // if (verification?.verified) {
            //     setMessage("Success!");
            // } else {
            //     setMessage(`<pre>${JSON.stringify(verification)}</pre>`);
            // }
        } catch (err: any) {
            setMessage(err.message || "An unexpected error occurred.");
        }
    };

    const openQRModal = (email, sessionId) => {
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
            "https://sgtlxnqd-5173.brs.devtunnels.ms/biometric?email=" + JSON.stringify(email) + "&sessionId=" + sessionId
        )}&size=200x200`;

        const modalContent = `
            <div style="text-align: center;">
                <h2>Scan this QR code with your mobile device</h2>
                <img src="${qrCodeUrl}" alt="QR Code" />
                <button id="closeModalBtn">Close</button>
            </div>
        `;

        const modal = document.createElement("div");
        modal.id = "qrModal";
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
        modal.style.display = "flex";
        modal.style.justifyContent = "center";
        modal.style.alignItems = "center";
        modal.innerHTML = `
      <div style="background: white; padding: 20px; border-radius: 8px; max-width: 300px; width: 90%;">
        ${modalContent}
      </div>
    `;

        document.body.appendChild(modal);

        document.getElementById("closeModalBtn").onclick = () => {
            document.body.removeChild(modal);
            setMessage("");
        };
    }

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
                        Welcome DESKTOP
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
