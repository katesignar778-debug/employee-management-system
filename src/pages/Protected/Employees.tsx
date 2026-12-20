
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'
import {
    Box,
    Button,
    Flex,
    Heading,
    Stack,
    Text,
} from '@chakra-ui/react'
import {
    LuPlus,
    LuUsers,
    LuUserRound,
} from 'react-icons/lu'
import EmployeeFormDialog from '@/components/dialogs/EmployeeFormDialog'
import EmployeeTable from '@/components/Employees/EmployeeTable'
import { useEmployees } from '@/hooks/useEmployees'
import type { Employee, EmployeeFormValues } from '@/types/employee'

export default function Employees() {
    const { isAdmin } = useAuth()

    const {
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
    } = useEmployees()

    const [dialogOpen, setDialogOpen] = useState(false)
    const [selected, setSelected] = useState<Employee | null>(null)

    const handleAddClick = () => {
        setSelected(null)
        setDialogOpen(true)
    }

    const handleEditClick = (employee: Employee) => {
        setSelected(employee)
        setDialogOpen(true)
    }

    const handleSubmit = async (values: EmployeeFormValues) => {
        if (selected) {
            await updateEmployee(selected.id, values)
        } else {
            await addEmployee(values)
        }
    }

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
                            <LuUsers size={25} />
                        </Flex>

                        <Box>
                            <Heading
                                fontSize={{ base: '2xl', md: '3xl' }}
                                fontWeight="700"
                            >
                                Employees
                            </Heading>

                            <Text color="#BDBDBD" fontSize="sm" mt="1">
                                Employee Records Management
                            </Text>
                        </Box>
                    </Flex>

                    <Text color="#D0D0D0" fontSize="sm" mt="4">
                        Manage, organize, and maintain your employee information.
                    </Text>
                </Box>

                <Button
                    size="lg"
                    bg="#C49A42"
                    color="#252525"
                    fontWeight="700"
                    px="6"
                    borderRadius="lg"
                    onClick={handleAddClick}
                    _hover={{
                        bg: '#E5BC62',
                        transform: 'translateY(-2px)',
                        shadow: 'md',
                    }}
                    transition="all 0.2s"
                >
                    <LuPlus size={19} />
                    Add Employee
                </Button>
            </Flex>

            {/* Employee Summary */}
            <Flex
                bg="#353535"
                border="1px solid"
                borderColor="#505050"
                borderRadius="xl"
                p="5"
                align="center"
                gap="4"
            >
                <Flex
                    w="50px"
                    h="50px"
                    bg="#292929"
                    color="#E5BC62"
                    borderRadius="lg"
                    align="center"
                    justify="center"
                >
                    <LuUserRound size={25} />
                </Flex>

                <Box>
                    <Text color="#BDBDBD" fontSize="sm">
                        Total Registered Employees
                    </Text>

                    <Heading fontSize="2xl" fontWeight="700" mt="1">
                        {employees.length}
                    </Heading>
                </Box>
            </Flex>

            {/* Employee Table Section */}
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
                            Employee Directory
                        </Heading>

                        <Text color="#BDBDBD" fontSize="xs" mt="1">
                            View and manage employee records.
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
                        {employees.length} Records
                    </Text>
                </Flex>

                <Box p={{ base: '3', md: '5' }}>
                    <EmployeeTable
                        employees={employees}
                        isAdmin={isAdmin}
                        onEdit={handleEditClick}
                        onDelete={deleteEmployee}
                    />
                </Box>
            </Box>

            {/* Employee Form Dialog */}
            {dialogOpen && (
                <EmployeeFormDialog
                    key={selected?.id ?? 'new'}
                    open={dialogOpen}
                    employee={selected}
                    onClose={() => setDialogOpen(false)}
                    onSubmit={handleSubmit}
                />
            )}

        </Stack>
    )
}
