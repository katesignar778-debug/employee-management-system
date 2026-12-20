
import { useState, type FormEvent } from 'react'
import {
    Box,
    Button,
    Checkbox,
    CloseButton,
    Dialog,
    Field,
    Flex,
    Input,
    Portal,
    Stack,
    Text,
} from '@chakra-ui/react'
import { LuUserPlus, LuShieldCheck } from 'react-icons/lu'
import {
    EMPTY_USER_FORM,
    USER_FIELDS,
    type AppUser,
    type UserFormValues,
} from '@/types/user'

interface UserFormDialogProps {
    open: boolean
    user: AppUser | null
    onClose: () => void
    onSubmit: (values: UserFormValues) => Promise<void>
}

export default function UserFormDialog({
    open,
    user,
    onClose,
    onSubmit,
}: UserFormDialogProps) {
    const [values, setValues] = useState<UserFormValues>(() =>
        user
            ? {
                  full_name: user.full_name,
                  email: user.email,
                  is_admin: user.is_admin,
              }
            : EMPTY_USER_FORM
    )

    const [saving, setSaving] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        const newErrors: Record<string, string> = {}

        if (!values.full_name.trim()) {
            newErrors.full_name = 'Full name is required.'
        }

        if (!values.email.trim()) {
            newErrors.email = 'Email is required.'
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
        ) {
            newErrors.email = 'Please enter a valid email address.'
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) return

        setSaving(true)

        try {
            await onSubmit({
                ...values,
                full_name: values.full_name.trim(),
                email: values.email.trim(),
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
                        maxW="36rem"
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
                                        <LuUserPlus size={23} />
                                    </Flex>

                                    <Box flex="1">
                                        <Dialog.Title
                                            fontSize="xl"
                                            fontWeight="700"
                                            color="#E5BC62"
                                        >
                                            {user ? 'Update User' : 'Add New User'}
                                        </Dialog.Title>

                                        <Text
                                            fontSize="sm"
                                            color="#BDBDBD"
                                            mt="1"
                                        >
                                            Manage user information and access permissions.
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
                                            USER INFORMATION
                                        </Text>

                                        <Text
                                            fontSize="xs"
                                            color="#AFAFAF"
                                        >
                                            Enter the user's account details.
                                        </Text>
                                    </Box>

                                    <Stack gap="4">
                                        {USER_FIELDS.map((field) => (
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
                                    </Stack>

                                    {/* Administrator Access */}
                                    <Box
                                        bg="#292929"
                                        border="1px solid"
                                        borderColor="#606060"
                                        borderRadius="xl"
                                        p="4"
                                    >
                                        <Flex align="flex-start" gap="3">
                                            <Flex
                                                align="center"
                                                justify="center"
                                                boxSize="2.5rem"
                                                flexShrink={0}
                                                bg="#45402F"
                                                color="#E5BC62"
                                                borderRadius="lg"
                                            >
                                                <LuShieldCheck size={21} />
                                            </Flex>

                                            <Box flex="1">
                                                <Checkbox.Root
                                                    checked={values.is_admin}
                                                    onCheckedChange={(details) =>
                                                        setValues((prev) => ({
                                                            ...prev,
                                                            is_admin: Boolean(details.checked),
                                                        }))
                                                    }
                                                >
                                                    <Checkbox.HiddenInput />
                                                    <Checkbox.Control
                                                        borderColor="#C49A42"
                                                        _checked={{
                                                            bg: '#C49A42',
                                                            borderColor: '#C49A42',
                                                        }}
                                                    />

                                                    <Checkbox.Label
                                                        color="white"
                                                        fontWeight="700"
                                                        fontSize="sm"
                                                    >
                                                        Administrator Access
                                                    </Checkbox.Label>
                                                </Checkbox.Root>

                                                <Text
                                                    fontSize="xs"
                                                    color="#BDBDBD"
                                                    mt="2"
                                                >
                                                    Allow this user to access administrative
                                                    features, including user management.
                                                </Text>

                                                <Text
                                                    fontSize="xs"
                                                    color={values.is_admin ? '#E5BC62' : '#BDBDBD'}
                                                    fontWeight="600"
                                                    mt="2"
                                                >
                                                    {values.is_admin
                                                        ? 'Administrator privileges enabled'
                                                        : 'Regular user access'}
                                                </Text>
                                            </Box>
                                        </Flex>
                                    </Box>

                                    <Box
                                        bg="#303030"
                                        border="1px solid"
                                        borderColor="#505050"
                                        borderRadius="lg"
                                        p="3"
                                    >
                                        <Text fontSize="xs" color="#BDBDBD">
                                            <Text
                                                as="span"
                                                color="#E5BC62"
                                                fontWeight="700"
                                            >
                                                Note:
                                            </Text>{' '}
                                            Review the access permission before saving.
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
                                    {user ? 'Save Changes' : 'Add User'}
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
