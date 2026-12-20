
import { useEffect, useState } from 'react'
import { Box, Flex } from '@chakra-ui/react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../../utils/supabase'
import Header from '@/components/Layout/Header'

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

    if (loading) {
        return <Box p={6}>Checking authentication...</Box>
    }

    if (!authenticated) {
        return <Navigate to="/login" replace />
    }

    return (
        <Flex direction="column" minH="100vh" w="100%">
            <Header />
            <Box as="main" flex="1" w="100%" p={{ base: 4, md: 6 }}>
                <Outlet />
            </Box>
        </Flex>
    )
}
