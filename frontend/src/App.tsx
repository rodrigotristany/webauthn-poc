import {
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import { Outlet } from "react-router-dom";

export default function App() {

  return (
    <Box
      minH="100vh"
      bg={useColorModeValue("gray.50", "gray.900")}
      bgPosition="center"
      bgRepeat="no-repeat"
      bgSize="cover"
    >
      <Outlet />
    </Box>
  );
}
