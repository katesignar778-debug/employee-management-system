

import {
    Avatar,
    Badge,
    Box,
    Button,
    Flex,
    HStack,
    Table,
    Text,
    VStack,
} from '@chakra-ui/react'
import { LuPencil, LuTrash2, LuUsers } from 'react-icons/lu'
import { EMPLOYEE_FIELDS, type Employee } from '@/types/employee'

interface EmployeeTableProps {
    employees: Employee[]
    isAdmin: boolean
    onEdit: (employee: Employee) => void
    onDelete: (id: string) => void
}

export default function EmployeeTable({
    employees,
    isAdmin,
    onEdit,
    onDelete,
}: EmployeeTableProps) {
    const visibleFields = EMPLOYEE_FIELDS.filter(
        (col) => isAdmin || (col.key !== 'email' && col.key !== 'phone')
    )

    if (employees.length === 0) {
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
                    No Employees Found
                </Text>

                <Text fontSize="sm" color="#BDBDBD">
                    There are currently no employee records available.
                </Text>

                <Badge
                    mt="1"
                    bg="#45402F"
                    color="#E5BC62"
                    px="3"
                    py="1"
                    borderRadius="full"
                >
                    Employee Directory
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
                            {visibleFields.map((col) => (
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
                                textAlign="right"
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
                                Actions
                            </Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>

                    <Table.Body>
                        {employees.map((emp) => (
                            <Table.Row
                                key={emp.id}
                                bg="#353535"
                                transition="background 0.2s"
                                _hover={{ bg: '#414141' }}
                            >
                                {visibleFields.map((col) => (
                                    <Table.Cell
                                        key={col.key}
                                        whiteSpace="nowrap"
                                        fontSize="sm"
                                        color="#FFFFFF"
                                        py="4"
                                        px="5"
                                        borderColor="#505050"
                                    >
                                        {col.key === 'f_name' ? (
                                            <HStack gap="3">
                                                <Avatar.Root
                                                    size="sm"
                                                    bg="#C49A42"
                                                    color="#292929"
                                                >
                                                    <Avatar.Fallback
                                                        name={`${emp.f_name} ${emp.l_name}`}
                                                    />
                                                </Avatar.Root>

                                                <Text fontWeight="600">
                                                    {emp[col.key] || '—'}
                                                </Text>
                                            </HStack>
                                        ) : (
                                            <Text color="#D0D0D0">
                                                {emp[col.key] || '—'}
                                            </Text>
                                        )}
                                    </Table.Cell>
                                ))}

                                <Table.Cell
                                    textAlign="right"
                                    whiteSpace="nowrap"
                                    py="3"
                                    px="5"
                                    borderColor="#505050"
                                >
                                    <HStack justify="flex-end" gap="2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            borderColor="#C49A42"
                                            color="#E5BC62"
                                            borderRadius="lg"
                                            onClick={() => onEdit(emp)}
                                            _hover={{
                                                bg: '#C49A42',
                                                color: '#252525',
                                            }}
                                        >
                                            <LuPencil />
                                            Update
                                        </Button>

                                        <Button
                                            size="sm"
                                            bg="#713B3B"
                                            color="white"
                                            borderRadius="lg"
                                            onClick={() => onDelete(emp.id)}
                                            _hover={{
                                                bg: '#914747',
                                            }}
                                        >
                                            <LuTrash2 />
                                            Delete
                                        </Button>
                                    </HStack>
                                </Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Table.ScrollArea>
        </Box>
    )
}
