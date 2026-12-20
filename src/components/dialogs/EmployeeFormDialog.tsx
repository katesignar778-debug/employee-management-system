
import { useState, type FormEvent } from 'react'
import {
    Box,
    Button,
    CloseButton,
    Dialog,
    Field,
    Flex,
    Input,
    Portal,
    SimpleGrid,
    Stack,
    Text,
} from '@chakra-ui/react'
import { LuUserPlus, LuUsers } from 'react-icons/lu'
import {
    EMPTY_EMPLOYEE_FORM,
    EMPLOYEE_FIELDS,
    type Employee,
    type EmployeeFormValues,
} from '@/types/employee'

interface EmployeeFormDialogProps {
    open: boolean
    employee: Employee | null
    onClose: () => void
    onSubmit: (values: EmployeeFormValues) => Promise<void>
}

export default function EmployeeFormDialog({
    open,
    employee,
    onClose,
    onSubmit,
}: EmployeeFormDialogProps) {
    const [values, setValues] = useState<EmployeeFormValues>(() =>
        employee
            ? {
                  f_name: employee.f_name,
                  m_name: employee.m_name,
                  l_name: employee.l_name,
                  ext_name: employee.ext_name,
                  email: employee.email,
                  phone: employee.phone,
              }
            : EMPTY_EMPLOYEE_FORM
    )

    const [errors, setErrors] = useState<Record<string, string>>({})
    const [saving, setSaving] = useState(false)

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!values.f_name.trim()) {
            newErrors.f_name = 'First name is required.'
        }

        if (!values.l_name.trim()) {
            newErrors.l_name = 'Last name is required.'
        }

        if (!values.email.trim()) {
            newErrors.email = 'Email is required.'
        } else if (!values.email.includes('@')) {
            newErrors.email = 'Email must include @.'
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
        ) {
            newErrors.email = 'Please enter a valid email address.'
        }

        if (!values.phone.trim()) {
            newErrors.phone = 'Phone number is required.'
        } else if (!/^\+?[0-9\s()-]{7,20}$/.test(values.phone.trim())) {
            newErrors.phone = 'Please enter a valid phone number.'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        setSaving(true)

        try {
            await onSubmit({
                ...values,
                f_name: values.f_name.trim(),
                m_name: values.m_name.trim(),
                l_name: values.l_name.trim(),
                ext_name: values.ext_name.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
            })

            onClose()
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(details) => {
                if (!details.open) onClose()
            }}
            placement="center"
        >
            <Portal>
                <Dialog.Backdrop bg="blackAlpha.800" />

                <Dialog.Positioner px="1rem" py="1rem">
                    <Dialog.Content
                        maxW="40rem"
                        maxH="90vh"
                        overflow="hidden"
                        bg="#353535"
                        color="white"
                        border="1px solid"
                        borderColor="#C49A42"
                        borderRadius="2xl"
                        shadow="2xl"
                    >
                        <form onSubmit={handleSubmit}>
                            {/* Header */}
                            <Dialog.Header
                                bg="#303030"
                                borderBottom="1px solid"
                                borderColor="#505050"
                                px="6"
                                py="5"
                            >
                                <Flex align="center" gap="4" w="100%">
                                    <Flex
                                        align="center"
                                        justify="center"
                                        boxSize="3rem"
                                        flexShrink={0}
                                        bg="#C49A42"
                                        color="#292929"
                                        borderRadius="xl"
                                    >
                                        <LuUsers size={23} />
                                    </Flex>

                                    <Box flex="1">
                                        <Dialog.Title
                                            fontSize="xl"
                                            fontWeight="700"
                                            color="#E5BC62"
                                        >
                                            {employee
                                                ? 'Update Employee'
                                                : 'Add New Employee'}
                                        </Dialog.Title>

                                        <Text
                                            fontSize="sm"
                                            color="#BDBDBD"
                                            mt="1"
                                        >
                                            {employee
                                                ? 'Update the employee details below.'
                                                : 'Complete the form to register a new employee.'}
                                        </Text>
                                    </Box>
                                </Flex>
                            </Dialog.Header>

                            {/* Form Body */}
                            <Dialog.Body
                                px="6"
                                py="6"
                                overflowY="auto"
                            >
                                <Stack gap="5">
                                    <Box>
                                        <Text
                                            fontSize="xs"
                                            fontWeight="700"
                                            color="#E5BC62"
                                            letterSpacing="wider"
                                            mb="1"
                                        >
                                            EMPLOYEE INFORMATION
                                        </Text>

                                        <Text
                                            fontSize="xs"
                                            color="#AFAFAF"
                                        >
                                            Fields marked as required must be completed.
                                        </Text>
                                    </Box>

                                    <SimpleGrid
                                        columns={{ base: 1, md: 2 }}
                                        gap="5"
                                    >
                                        {EMPLOYEE_FIELDS.map((field) => (
                                            <Field.Root
                                                key={field.key}
                                                required={field.required}
                                                invalid={!!errors[field.key]}
                                            >
                                                <Field.Label
                                                    color="#E5BC62"
                                                    fontSize="sm"
                                                    fontWeight="600"
                                                    mb="2"
                                                >
                                                    {field.label}
                                                </Field.Label>

                                                <Input
                                                    type={field.type ?? 'text'}
                                                    value={values[field.key]}
                                                    onChange={(e) => {
                                                        setValues((prev) => ({
                                                            ...prev,
                                                            [field.key]: e.target.value,
                                                        }))

                                                        setErrors((prev) => ({
                                                            ...prev,
                                                            [field.key]: '',
                                                        }))
                                                    }}
                                                    placeholder={field.placeholder}
                                                    h="3rem"
                                                    fontSize="sm"
                                                    bg="#292929"
                                                    color="white"
                                                    border="1px solid"
                                                    borderColor={
                                                        errors[field.key]
                                                            ? '#E05252'
                                                            : '#606060'
                                                    }
                                                    borderRadius="lg"
                                                    _placeholder={{
                                                        color: '#999999',
                                                    }}
                                                    _hover={{
                                                        borderColor: '#C49A42',
                                                    }}
                                                    _focus={{
                                                        borderColor: '#E5BC62',
                                                        boxShadow: '0 0 0 1px #E5BC62',
                                                    }}
                                                />

                                                {errors[field.key] && (
                                                    <Field.ErrorText>
                                                        {errors[field.key]}
                                                    </Field.ErrorText>
                                                )}
                                            </Field.Root>
                                        ))}
                                    </SimpleGrid>

                                    <Box
                                        bg="#303030"
                                        border="1px solid"
                                        borderColor="#505050"
                                        borderRadius="lg"
                                        p="3"
                                    >
                                        <Text
                                            fontSize="xs"
                                            color="#BDBDBD"
                                        >
                                            <Text
                                                as="span"
                                                color="#E5BC62"
                                                fontWeight="700"
                                            >
                                                Reminder:
                                            </Text>{' '}
                                            Please double-check the employee's
                                            contact information before saving.
                                        </Text>
                                    </Box>
                                </Stack>
                            </Dialog.Body>

                            {/* Footer */}
                            <Dialog.Footer
                                bg="#303030"
                                borderTop="1px solid"
                                borderColor="#505050"
                                px="6"
                                py="4"
                                gap="3"
                            >
                                <Button
                                    type="button"
                                    variant="outline"
                                    borderColor="#777777"
                                    color="#D0D0D0"
                                    borderRadius="lg"
                                    onClick={onClose}
                                    _hover={{
                                        bg: '#454545',
                                        borderColor: '#AAAAAA',
                                    }}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    bg="#C49A42"
                                    color="#252525"
                                    fontWeight="700"
                                    borderRadius="lg"
                                    loading={saving}
                                    _hover={{
                                        bg: '#E5BC62',
                                        transform: 'translateY(-1px)',
                                    }}
                                >
                                    <LuUserPlus />
                                    {employee ? 'Save Changes' : 'Add Employee'}
                                </Button>
                            </Dialog.Footer>

                            <Dialog.CloseTrigger asChild>
                                <CloseButton
                                    size="sm"
                                    position="absolute"
                                    top="4"
                                    right="4"
                                    color="#D0D0D0"
                                    _hover={{
                                        bg: '#505050',
                                        color: 'white',
                                    }}
                                />
                            </Dialog.CloseTrigger>
                        </form>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}
