
import {
    Avatar,
    Badge,
    Box,
    Flex,
    Table,
    Text,
    VStack,
} from '@chakra-ui/react'
import { LuUsers } from 'react-icons/lu'
import { USER_FIELDS, type AppUser } from '@/types/user'

interface UserTableProps {
    users: AppUser[]
}

export default function UserTable({ users }: UserTableProps) {
    if (users.length === 0) {
        return (
            <VStack
                py="5rem"
                px="4"
                textAlign="center"
                gap="3"
                bg="#303030"
                borderRadius="xl"
            >
                <Flex
                    align="center"
                    justify="center"
                    boxSize="4.5rem"
                    bg="#45402F"
                    color="#E5BC62"
                    borderRadius="full"
                >
                    <LuUsers size={32} />
                </Flex>

                <Text fontSize="lg" fontWeight="700" color="white">
                    No Users Found
                </Text>

                <Text fontSize="sm" color="#BDBDBD">
                    There are currently no registered users.
                </Text>

                <Badge
                    mt="1"
                    bg="#45402F"
                    color="#E5BC62"
                    px="3"
                    py="1"
                    borderRadius="full"
                >
                    User Directory
                </Badge>
            </VStack>
        )
    }

    return (
        <Box
            border="1px solid"
            borderColor="#505050"
            borderRadius="xl"
            overflow="hidden"
            bg="#303030"
        >
            <Table.ScrollArea maxW="100%">
                <Table.Root size="md" interactive>
                    <Table.Header bg="#292929">
                        <Table.Row>
                            {USER_FIELDS.map((col) => (
                                <Table.ColumnHeader
                                    key={col.key}
                                    whiteSpace="nowrap"
                                    fontSize="xs"
                                    fontWeight="700"
                                    letterSpacing="wider"
                                    textTransform="uppercase"
                                    color="#E5BC62"
                                    py="4"
                                    px="5"
                                    borderColor="#505050"
                                >
                                    {col.label}
                                </Table.ColumnHeader>
                            ))}

                            <Table.ColumnHeader
                                whiteSpace="nowrap"
                                fontSize="xs"
                                fontWeight="700"
                                letterSpacing="wider"
                                textTransform="uppercase"
                                color="#E5BC62"
                                py="4"
                                px="5"
                                borderColor="#505050"
                            >
                                Account Role
                            </Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>

                    <Table.Body>
                        {users.map((u) => (
                            <Table.Row
                                key={u.id}
                                bg="#353535"
                                transition="background 0.2s"
                                _hover={{ bg: '#414141' }}
                            >
                                {USER_FIELDS.map((col) => (
                                    <Table.Cell
                                        key={col.key}
                                        whiteSpace="nowrap"
                                        fontSize="sm"
                                        color="#FFFFFF"
                                        py="4"
                                        px="5"
                                        borderColor="#505050"
                                    >
                                        {col.key === 'full_name' ? (
                                            <Flex align="center" gap="3">
                                                <Avatar.Root
                                                    size="sm"
                                                    bg="#C49A42"
                                                    color="#292929"
                                                >
                                                    <Avatar.Fallback
                                                        name={u.full_name}
                                                    />
                                                </Avatar.Root>

                                                <Text fontWeight="600">
                                                    {u[col.key] || '—'}
                                                </Text>
                                            </Flex>
                                        ) : (
                                            <Text color="#D0D0D0">
                                                {u[col.key] || '—'}
                                            </Text>
                                        )}
                                    </Table.Cell>
                                ))}

                                <Table.Cell
                                    whiteSpace="nowrap"
                                    py="4"
                                    px="5"
                                    borderColor="#505050"
                                >
                                    <Badge
                                        display="inline-flex"
                                        alignItems="center"
                                        gap="1.5"
                                        px="3"
                                        py="1.5"
                                        borderRadius="full"
                                        bg={u.is_admin ? '#6B5428' : '#454545'}
                                        color={u.is_admin ? '#E5BC62' : '#D0D0D0'}
                                        fontWeight="600"
                                        fontSize="xs"
                                    >
                                        <Box
                                            boxSize="1.5"
                                            borderRadius="full"
                                            bg={u.is_admin ? '#E5BC62' : '#A0A0A0'}
                                        />
                                        {u.is_admin ? 'Administrator' : 'Regular User'}
                                    </Badge>
                                </Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Table.ScrollArea>
        </Box>
    )
}
