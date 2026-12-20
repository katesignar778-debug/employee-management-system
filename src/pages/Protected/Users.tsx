
import { useState } from 'react'
import {
    Box,
    Button,
    Flex,
    Heading,
    Stack,
    Text,
    Grid,
} from '@chakra-ui/react'

import {
    LuPlus,
    LuShieldCheck,
    LuUsers,
    LuUserCog,
} from 'react-icons/lu'

import UserFormDialog from '@/components/dialogs/UserFormDialog'
import UserTable from '@/components/Users/UserTable'
import { useUsers } from '@/hooks/useUsers'

export default function Users() {
    const { users, addUser } = useUsers()
    const [dialogOpen, setDialogOpen] = useState(false)

    const adminCount = users.filter((user) => user.is_admin).length
    const regularCount = users.length - adminCount

    return (
        <Stack w="100%" gap="6" color="white">

            {/* Page Header */}
            <Flex
                justify="space-between"
                align={{ base: 'flex-start', md: 'center' }}
                direction={{ base: 'column', md: 'row' }}
                gap="4"
            >
                <Box>
                    <Flex align="center" gap="3">
                        <Flex
                            w="48px"
                            h="48px"
                            align="center"
                            justify="center"
                            bg="#353535"
                            color="#E5BC62"
                            border="1px solid"
                            borderColor="#505050"
                            borderRadius="xl"
                        >
                            <LuShieldCheck size={25} />
                        </Flex>

                        <Box>
                            <Heading
                                fontSize={{ base: '2xl', md: '3xl' }}
                                fontWeight="700"
                            >
                                Users
                            </Heading>

                            <Text color="#BDBDBD" fontSize="sm" mt="1">
                                System Account Management
                            </Text>
                        </Box>
                    </Flex>

                    <Text color="#D0D0D0" fontSize="sm" mt="4">
                        Manage system accounts, administrator access, and user roles.
                    </Text>
                </Box>

                {/* Add User Button */}
                <Button
                    size="lg"
                    bg="#C49A42"
                    color="#252525"
                    fontWeight="700"
                    px="6"
                    borderRadius="lg"
                    onClick={() => setDialogOpen(true)}
                    _hover={{
                        bg: '#E5BC62',
                        transform: 'translateY(-2px)',
                        shadow: 'md',
                    }}
                    transition="all 0.2s"
                >
                    <LuPlus size={19} />
                    Add User
                </Button>
            </Flex>

            {/* User Statistics */}
            <Grid
                templateColumns={{
                    base: '1fr',
                    sm: 'repeat(2, 1fr)',
                    lg: 'repeat(3, 1fr)',
                }}
                gap="4"
            >
                <Box
                    bg="#353535"
                    border="1px solid"
                    borderColor="#505050"
                    borderRadius="xl"
                    p="5"
                >
                    <Flex justify="space-between" align="center">
                        <Text color="#BDBDBD" fontSize="sm">
                            Total Users
                        </Text>

                        <Box color="#E5BC62">
                            <LuUsers size={24} />
                        </Box>
                    </Flex>

                    <Heading fontSize="3xl" mt="4" fontWeight="700">
                        {users.length}
                    </Heading>

                    <Text color="#BDBDBD" fontSize="xs" mt="2">
                        Registered system accounts
                    </Text>
                </Box>

                <Box
                    bg="#353535"
                    border="1px solid"
                    borderColor="#505050"
                    borderRadius="xl"
                    p="5"
                >
                    <Flex justify="space-between" align="center">
                        <Text color="#BDBDBD" fontSize="sm">
                            Administrators
                        </Text>

                        <Box color="#E5BC62">
                            <LuShieldCheck size={24} />
                        </Box>
                    </Flex>

                    <Heading fontSize="3xl" mt="4" fontWeight="700">
                        {adminCount}
                    </Heading>

                    <Text color="#BDBDBD" fontSize="xs" mt="2">
                        Users with admin access
                    </Text>
                </Box>

                <Box
                    bg="#353535"
                    border="1px solid"
                    borderColor="#505050"
                    borderRadius="xl"
                    p="5"
                >
                    <Flex justify="space-between" align="center">
                        <Text color="#BDBDBD" fontSize="sm">
                            Regular Users
                        </Text>

                        <Box color="#E5BC62">
                            <LuUserCog size={24} />
                        </Box>
                    </Flex>

                    <Heading fontSize="3xl" mt="4" fontWeight="700">
                        {regularCount}
                    </Heading>

                    <Text color="#BDBDBD" fontSize="xs" mt="2">
                        Users without admin access
                    </Text>
                </Box>
            </Grid>

            {/* User Directory */}
            <Box
                w="100%"
                bg="#353535"
                border="1px solid"
                borderColor="#505050"
                borderRadius="xl"
                overflow="hidden"
            >
                <Flex
                    justify="space-between"
                    align="center"
                    px={{ base: '4', md: '6' }}
                    py="5"
                    borderBottom="1px solid"
                    borderColor="#505050"
                    wrap="wrap"
                    gap="3"
                >
                    <Box>
                        <Heading fontSize="lg" fontWeight="700">
                            User Directory
                        </Heading>

                        <Text color="#BDBDBD" fontSize="xs" mt="1">
                            View registered accounts and their access roles.
                        </Text>
                    </Box>

                    <Text
                        color="#E5BC62"
                        bg="#292929"
                        border="1px solid"
                        borderColor="#505050"
                        borderRadius="full"
                        px="3"
                        py="1"
                        fontSize="xs"
                        fontWeight="600"
                    >
                        {users.length} Records
                    </Text>
                </Flex>

                <Box p={{ base: '3', md: '5' }}>
                    <UserTable users={users} />
                </Box>
            </Box>

            {/* Add User Dialog */}
            {dialogOpen && (
                <UserFormDialog
                    open={dialogOpen}
                    user={null}
                    onClose={() => setDialogOpen(false)}
                    onSubmit={addUser}
                />
            )}

        </Stack>
    )
}
