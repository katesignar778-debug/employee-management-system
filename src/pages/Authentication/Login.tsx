
import {
    Box,
    Flex,
    Heading,
    Stack,
    Text,
} from '@chakra-ui/react'

import {
    LuBriefcaseBusiness,
    LuShieldCheck,
} from 'react-icons/lu'

import LoginForm from '@/components/Authentication/LoginForm'

export default function Login() {
    return (
        <Flex
            w="100%"
            minH="100dvh"
            align="center"
            justify="center"
            bg="#292929"
            px={{ base: '1rem', md: '2rem' }}
            py="8"
        >
            <Stack
                w="100%"
                maxW="30rem"
                gap="7"
                align="center"
            >
                {/* Branding */}
                <Box textAlign="center" w="100%">
                    <Flex
                        w="76px"
                        h="76px"
                        bg="#353535"
                        border="1px solid"
                        borderColor="#C49A42"
                        borderRadius="2xl"
                        align="center"
                        justify="center"
                        mx="auto"
                        mb="5"
                        color="#E5BC62"
                        shadow="0 8px 25px rgba(0,0,0,0.25)"
                    >
                        <LuBriefcaseBusiness size={38} />
                    </Flex>

                    <Text
                        color="#E5BC62"
                        fontSize="xs"
                        fontWeight="700"
                        letterSpacing="widest"
                    >
                        WELCOME TO
                    </Text>

                    <Heading
                        color="white"
                        fontSize={{ base: '2xl', md: '3xl' }}
                        fontWeight="800"
                        mt="2"
                    >
                        Employee Management
                    </Heading>

                    <Text
                        color="#E5BC62"
                        fontSize="sm"
                        fontWeight="700"
                        mt="2"
                        letterSpacing="widest"
                    >
                        SYSTEM
                    </Text>

                    <Text
                        color="#BDBDBD"
                        fontSize="sm"
                        mt="4"
                    >
                        Sign in to access your management workspace.
                    </Text>
                </Box>

                {/* Login Card */}
                <Box
                    w="100%"
                    bg="#353535"
                    border="1px solid"
                    borderColor="#505050"
                    borderTop="3px solid"
                    borderTopColor="#C49A42"
                    borderRadius="2xl"
                    p={{ base: '5', md: '7' }}
                    boxShadow="0 15px 40px rgba(0,0,0,0.3)"
                >
                    <Flex align="center" gap="3" mb="6">
                        <Flex
                            w="42px"
                            h="42px"
                            bg="#292929"
                            color="#E5BC62"
                            borderRadius="lg"
                            align="center"
                            justify="center"
                        >
                            <LuShieldCheck size={22} />
                        </Flex>

                        <Box>
                            <Heading
                                color="white"
                                fontSize="lg"
                                fontWeight="700"
                            >
                                Sign In
                            </Heading>

                            <Text color="#BDBDBD" fontSize="xs" mt="1">
                                Enter your account credentials below.
                            </Text>
                        </Box>
                    </Flex>

                    <LoginForm />
                </Box>

                {/* Footer */}
                <Stack gap="2" align="center">
                    <Flex align="center" gap="2">
                        <Box
                            w="6px"
                            h="6px"
                            bg="#C49A42"
                            borderRadius="full"
                        />

                        <Text
                            color="#D0D0D0"
                            fontSize="xs"
                            fontWeight="500"
                        >
                            Secure Employee Management Portal
                        </Text>
                    </Flex>

                    <Text
                        color="#888888"
                        fontSize="xs"
                        textAlign="center"
                    >
                        © {new Date().getFullYear()} Employee Management System.
                        All rights reserved.
                    </Text>
                </Stack>
            </Stack>
        </Flex>
    )
}
