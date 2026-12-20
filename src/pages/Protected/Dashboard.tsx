
import {
    Box,
    Flex,
    Grid,
    Heading,
    Stack,
    Text,
    Spinner,
} from '@chakra-ui/react'

import {
    LuUsers,
    LuUserCog,
    LuShieldCheck,
    LuActivity,
    LuArrowUpRight,
    LuBriefcaseBusiness,
} from 'react-icons/lu'

import { useEmployees } from '@/hooks/useEmployees'
import { useUsers } from '@/hooks/useUsers'

export default function Dashboard() {
    const { employees, loading: employeesLoading } = useEmployees()
    const { users, loading: usersLoading } = useUsers()

    const loading = employeesLoading || usersLoading

    const adminCount = users.filter((user) => user.is_admin).length

    const stats = [
        {
            title: 'Total Employees',
            value: employees.length,
            description: 'Employees in the records',
            icon: LuUsers,
        },
        {
            title: 'Total Users',
            value: users.length,
            description: 'Registered system users',
            icon: LuUserCog,
        },
        {
            title: 'Admin Users',
            value: adminCount,
            description: 'Users with admin access',
            icon: LuShieldCheck,
        },
    ]

    return (
        <Box w="100%" minH="100%" bg="#292929" color="white" p={{ base: '1rem', md: '2rem' }} borderRadius="xl">
            <Stack gap="7">

                {/* Dashboard Header */}
                <Flex justify="space-between" align={{ base: 'start', md: 'center' }} direction={{ base: 'column', md: 'row' }} gap="3">
                    <Box>
                        <Text color="#E5BC62" fontSize="xs" fontWeight="700" letterSpacing="widest" mb="2">
                            EMPLOYEE MANAGEMENT SYSTEM
                        </Text>

                        <Heading fontSize={{ base: '2xl', md: '3xl' }} fontWeight="700">
                            Dashboard
                        </Heading>

                        <Text color="#BDBDBD" fontSize="sm" mt="2">
                            View the current records and system information.
                        </Text>
                    </Box>

                    <Flex align="center" gap="2" bg="#353535" border="1px solid" borderColor="#505050" borderRadius="lg" px="4" py="3">
                        <Box color="#E5BC62">
                            <LuActivity size={18} />
                        </Box>
                        <Text fontSize="sm" color="#D0D0D0">
                            System Overview
                        </Text>
                    </Flex>
                </Flex>

                {/* Welcome Banner */}
                <Box position="relative" overflow="hidden" p={{ base: '6', md: '9' }} bg="#353535" border="1px solid" borderColor="#C49A42" borderRadius="2xl">
                    <Flex justify="space-between" align="center" gap="5" direction={{ base: 'column', md: 'row' }}>
                        <Box flex="1">
                            <Text color="#E5BC62" fontSize="sm" fontWeight="700" letterSpacing="widest">
                                WELCOME
                            </Text>

                            <Heading fontSize={{ base: '2xl', md: '4xl' }} fontWeight="700" mt="3" lineHeight="1.2">
                                Employee Records
                                <Text as="span" color="#E5BC62">
                                    {' '}Management
                                </Text>
                            </Heading>

                            <Text color="#D0D0D0" fontSize={{ base: 'sm', md: 'md' }} mt="4" maxW="34rem" lineHeight="1.8">
                                This system helps keep employee information
                                organized and makes it easier to manage
                                records and user accounts.
                            </Text>
                        </Box>

                        <Flex display={{ base: 'none', md: 'flex' }} w="130px" h="130px" borderRadius="full" bg="#292929" border="1px solid" borderColor="#C49A42" align="center" justify="center" color="#E5BC62">
                            <LuBriefcaseBusiness size={65} />
                        </Flex>
                    </Flex>
                </Box>

                {/* Statistics */}
                <Box>
                    <Box mb="4">
                        <Heading fontSize="xl" fontWeight="700">
                            System Statistics
                        </Heading>
                        <Text color="#BDBDBD" fontSize="sm" mt="1">
                            Current number of employees and system users.
                        </Text>
                    </Box>

                    <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap="4">
                        {stats.map((item) => {
                            const Icon = item.icon

                            return (
                                <Box
                                    key={item.title}
                                    bg="#353535"
                                    border="1px solid"
                                    borderColor="#505050"
                                    borderRadius="xl"
                                    p="5"
                                    transition="all 0.2s"
                                    _hover={{ borderColor: '#C49A42', transform: 'translateY(-3px)' }}
                                >
                                    <Flex justify="space-between" align="center">
                                        <Text color="#D0D0D0" fontSize="sm" fontWeight="500">
                                            {item.title}
                                        </Text>

                                        <Flex w="45px" h="45px" borderRadius="lg" bg="#292929" color="#E5BC62" align="center" justify="center">
                                            <Icon size={23} />
                                        </Flex>
                                    </Flex>

                                    <Heading fontSize="3xl" mt="5" fontWeight="700">
                                        {loading ? <Spinner size="sm" color="#E5BC62" /> : item.value}
                                    </Heading>

                                    <Text color="#BDBDBD" fontSize="xs" mt="2">
                                        {item.description}
                                    </Text>
                                </Box>
                            )
                        })}
                    </Grid>
                </Box>

                {/* System Overview */}
                <Box bg="#353535" border="1px solid" borderColor="#505050" borderRadius="xl" p={{ base: '5', md: '6' }}>
                    <Flex align="center" gap="3" mb="5">
                        <Flex w="42px" h="42px" borderRadius="lg" bg="#292929" color="#E5BC62" align="center" justify="center">
                            <LuActivity size={22} />
                        </Flex>

                        <Box>
                            <Heading fontSize="lg" fontWeight="700">
                                System Features
                            </Heading>
                            <Text color="#BDBDBD" fontSize="xs" mt="1">
                                Main functions of the system
                            </Text>
                        </Box>
                    </Flex>

                    <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap="4">
                        <Flex bg="#303030" border="1px solid" borderColor="#505050" borderRadius="lg" p="5" gap="4" align="center">
                            <Box color="#E5BC62">
                                <LuUsers size={28} />
                            </Box>

                            <Box>
                                <Text fontWeight="600">
                                    Employee Records
                                </Text>
                                <Text color="#BDBDBD" fontSize="xs" mt="1">
                                    Add, update, view, and delete employee information.
                                </Text>
                            </Box>
                        </Flex>

                        <Flex bg="#303030" border="1px solid" borderColor="#505050" borderRadius="lg" p="5" gap="4" align="center">
                            <Box color="#E5BC62">
                                <LuUserCog size={28} />
                            </Box>

                            <Box>
                                <Text fontWeight="600">
                                    User Accounts
                                </Text>
                                <Text color="#BDBDBD" fontSize="xs" mt="1">
                                    Manage user accounts and their access permissions.
                                </Text>
                            </Box>
                        </Flex>
                    </Grid>

                    <Flex justify="space-between" align="center" mt="5" pt="4" borderTop="1px solid" borderColor="#505050">
                        <Text color="#BDBDBD" fontSize="xs">
                            Employee Management System
                        </Text>

                        <Flex align="center" gap="2" color="#E5BC62">
                            <LuArrowUpRight size={15} />
                            <Text fontSize="xs" fontWeight="600">
                                Dashboard
                            </Text>
                        </Flex>
                    </Flex>
                </Box>

            </Stack>
        </Box>
    )
}
