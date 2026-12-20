

import { useEffect, useState } from 'react'
import {
    Box,
    Flex,
    Text,
    Spinner,
} from '@chakra-ui/react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '@/utils/supabase'
import Header from '@/components/Layout/Header'
import { LuBriefcaseBusiness } from 'react-icons/lu'

export default function ProtectedLayout() {
    const [loading, setLoading] = useState(true)
    const [authenticated, setAuthenticated] = useState(false)

    useEffect(() => {
        let mounted = true

        const checkSession = async () => {
            const { data, error } = await supabase.auth.getSession()

            if (mounted) {
                setAuthenticated(!error && !!data.session)
                setLoading(false)
            }
        }

        checkSession()

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (mounted) {
                setAuthenticated(!!session)
                setLoading(false)
            }
        })

        return () => {
            mounted = false
            subscription.unsubscribe()
        }
    }, [])

    // Loading Screen
    if (loading) {
        return (
            <Flex
                minH="100vh"
                w="100%"
                direction="column"
                align="center"
                justify="center"
                bg="#292929"
                gap="5"
            >
                <Flex
                    w="75px"
                    h="75px"
                    align="center"
                    justify="center"
                    bg="#353535"
                    border="1px solid"
                    borderColor="#C49A42"
                    borderRadius="2xl"
                    color="#E5BC62"
                >
                    <LuBriefcaseBusiness size={38} />
                </Flex>

                <Spinner
                    size="lg"
                    color="#E5BC62"
                    borderWidth="3px"
                />

                <Box textAlign="center">
                    <Text
                        color="white"
                        fontSize="lg"
                        fontWeight="700"
                    >
                        Employee Management System
                    </Text>

                    <Text
                        color="#BDBDBD"
                        fontSize="sm"
                        mt="2"
                    >
                        Checking authentication...
                    </Text>
                </Box>
            </Flex>
        )
    }

    // Redirect if not authenticated
    if (!authenticated) {
        return <Navigate to="/login" replace />
    }

    return (
        <Flex
            direction="column"
            minH="100vh"
            w="100%"
            bg="#292929"
            color="white"
        >
            {/* Navigation Header */}
            <Header />

            {/* Main Content */}
            <Box
                as="main"
                flex="1"
                w="100%"
                bg="#292929"
                px={{ base: 3, sm: 4, md: 6, lg: 8 }}
                py={{ base: 5, md: 7, lg: 8 }}
            >
                <Box
                    w="100%"
                    maxW="1600px"
                    mx="auto"
                >
                    <Outlet />
                </Box>
            </Box>

            {/* Footer */}
            <Box
                as="footer"
                w="100%"
                bg="#353535"
                borderTop="1px solid"
                borderColor="#505050"
                px="4"
                py="4"
            >
                <Text
                    textAlign="center"
                    color="#BDBDBD"
                    fontSize="xs"
                >
                    © {new Date().getFullYear()} Employee Management System.
                    All rights reserved.
                </Text>
            </Box>
        </Flex>
    )
}
