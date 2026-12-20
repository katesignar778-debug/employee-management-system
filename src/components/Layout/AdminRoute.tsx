
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Box } from '@chakra-ui/react'

export default function AdminRoute() {
    const { loading, isAdmin } = useAuth()

    if (loading) {
        return <Box p={6}>Checking admin access...</Box>
    }

    if (!isAdmin) {
        return <Navigate to="/dashboard" replace />
    }

    return <Outlet />
}
