
import { Box, Button, Flex, HStack, Text } from '@chakra-ui/react'
import {
    LuLayoutDashboard,
    LuUsers,
    LuUserCog,
    LuLogOut,
    LuBriefcaseBusiness,
} from 'react-icons/lu'
import { useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '@/utils/supabase'
import { useAuth } from '@/hooks/useAuth'

const NAV_ITEMS = [
    {
        label: 'Dashboard',
        path: '/dashboard',
        icon: LuLayoutDashboard,
    },
    {
        label: 'Employees',
        path: '/employees',
        icon: LuUsers,
    },
    {
        label: 'Users',
        path: '/users',
        icon: LuUserCog,
        adminOnly: true,
    },
]

export default function Header() {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const { isAdmin } = useAuth()

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()

        if (error) {
            console.error('Logout failed:', error.message)
            return
        }

        navigate('/login', { replace: true })
    }

    return (
        <Box
            as="header"
            w="100%"
            bg="#353535"
            color="white"
            borderBottom="1px solid"
            borderColor="#C49A42"
            zIndex="10"
            px={{ base: 3, md: 6 }}
            boxShadow="0 4px 12px rgba(0,0,0,0.15)"
        >
            <Flex
                minH="5rem"
                justify="space-between"
                align="center"
                gap="4"
            >
                {/* System Branding */}
                <Flex
                    align="center"
                    gap="3"
                    flexShrink={0}
                    cursor="pointer"
                    onClick={() => navigate('/dashboard')}
                >
                    <Flex
                        w="42px"
                        h="42px"
                        align="center"
                        justify="center"
                        bg="#292929"
                        color="#E5BC62"
                        border="1px solid"
                        borderColor="#C49A42"
                        borderRadius="lg"
                    >
                        <LuBriefcaseBusiness size={22} />
                    </Flex>

                    <Box display={{ base: 'none', sm: 'block' }}>
                        <Text
                            fontSize="sm"
                            fontWeight="800"
                            letterSpacing="wide"
                        >
                            EMPLOYEE
                        </Text>

                        <Text
                            fontSize="xs"
                            color="#E5BC62"
                            fontWeight="600"
                            letterSpacing="widest"
                        >
                            MANAGEMENT SYSTEM
                        </Text>
                    </Box>
                </Flex>

                {/* Navigation */}
                <Flex
                    align="center"
                    gap={{ base: 1, md: 3 }}
                    overflowX="auto"
                    flex="1"
                    justify="center"
                >
                    {NAV_ITEMS
                        .filter((item) => !item.adminOnly || isAdmin)
                        .map((item) => {
                            const isActive = pathname === item.path
                            const Icon = item.icon

                            return (
                                <Button
                                    key={item.path}
                                    size="md"
                                    variant="plain"
                                    position="relative"
                                    flexShrink={0}
                                    color={isActive ? '#E5BC62' : '#D0D0D0'}
                                    fontSize={{ base: 'xs', md: 'sm' }}
                                    fontWeight={isActive ? '700' : '500'}
                                    px={{ base: 2, md: 4 }}
                                    h="5rem"
                                    borderRadius="none"
                                    onClick={() => navigate(item.path)}
                                    _hover={{
                                        color: '#E5BC62',
                                        bg: 'rgba(229,188,98,0.07)',
                                    }}
                                    _after={{
                                        content: '""',
                                        position: 'absolute',
                                        bottom: 0,
                                        left: '15%',
                                        width: '70%',
                                        height: '3px',
                                        bg: '#E5BC62',
                                        borderRadius: 'full',
                                        transform: isActive
                                            ? 'scaleX(1)'
                                            : 'scaleX(0)',
                                        transition: 'transform 0.2s ease',
                                    }}
                                >
                                    <HStack gap="2">
                                        <Icon size={17} />
                                        <Text>{item.label}</Text>
                                    </HStack>
                                </Button>
                            )
                        })}
                </Flex>

                {/* Logout */}
                <Button
                    size="md"
                    bg="#C49A42"
                    color="#252525"
                    fontSize="sm"
                    fontWeight="700"
                    px={{ base: 3, md: 4 }}
                    flexShrink={0}
                    borderRadius="lg"
                    onClick={handleLogout}
                    _hover={{
                        bg: '#E5BC62',
                        transform: 'translateY(-1px)',
                        shadow: 'md',
                    }}
                    transition="all 0.2s"
                >
                    <LuLogOut size={17} />
                    <Text display={{ base: 'none', sm: 'block' }}>
                        Log out
                    </Text>
                </Button>
            </Flex>
        </Box>
    )
}
