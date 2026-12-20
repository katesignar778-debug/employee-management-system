
import { useState, type FormEvent } from 'react'
import {
    Box,
    Button,
    Field,
    IconButton,
    Input,
    Stack,
    Text,
    Flex,
} from '@chakra-ui/react'

import { LuEye, LuEyeOff, LuMail, LuLockKeyhole } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/utils/supabase'

type LoginValues = {
    email: string
    password: string
}

const LOGIN_FIELDS: {
    name: keyof LoginValues
    label: string
    type: string
    placeholder: string
    autoComplete: string
}[] = [
    {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'name@company.com',
        autoComplete: 'email',
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: 'Enter your password',
        autoComplete: 'current-password',
    },
]

export default function LoginForm() {
    const navigate = useNavigate()

    const [values, setValues] = useState<LoginValues>({
        email: '',
        password: '',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (name: keyof LoginValues, value: string) => {
        if (error) setError('')
        setValues((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!values.email.trim() || !values.password) {
            setError('Please enter your email and password.')
            return
        }

        setLoading(true)
        setError('')

        try {
            const { error: loginError } =
                await supabase.auth.signInWithPassword({
                    email: values.email.trim(),
                    password: values.password,
                })

            if (loginError) {
                setError('Invalid email or password.')
                return
            }

            navigate('/dashboard', { replace: true })
        } catch {
            setError('Unable to sign in. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Box
            as="form"
            onSubmit={handleSubmit}
            w="100%"
            color="white"
        >
            <Stack gap="5">

                {/* Login Fields */}
                <Stack gap="5">
                    {LOGIN_FIELDS.map((field) => {
                        const isPassword = field.name === 'password'
                        const Icon = isPassword ? LuLockKeyhole : LuMail

                        const inputType =
                            isPassword && showPassword
                                ? 'text'
                                : field.type

                        return (
                            <Field.Root key={field.name} required>
                                <Field.Label
                                    color="#E5BC62"
                                    fontSize="sm"
                                    fontWeight="600"
                                    mb="2"
                                >
                                    {field.label}
                                </Field.Label>

                                <Box position="relative" w="100%">
                                    <Flex
                                        position="absolute"
                                        left="3"
                                        top="50%"
                                        transform="translateY(-50%)"
                                        color="#BDBDBD"
                                        zIndex="1"
                                        pointerEvents="none"
                                    >
                                        <Icon size={18} />
                                    </Flex>

                                    <Input
                                        type={inputType}
                                        value={values[field.name]}
                                        onChange={(e) =>
                                            handleChange(
                                                field.name,
                                                e.target.value,
                                            )
                                        }
                                        placeholder={field.placeholder}
                                        autoComplete={field.autoComplete}
                                        h="3.25rem"
                                        fontSize="sm"
                                        bg="#292929"
                                        color="white"
                                        borderColor="#606060"
                                        borderRadius="lg"
                                        pl="11"
                                        pr={isPassword ? '12' : '4'}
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

                                    {isPassword && (
                                        <IconButton
                                            type="button"
                                            aria-label={
                                                showPassword
                                                    ? 'Hide password'
                                                    : 'Show password'
                                            }
                                            variant="ghost"
                                            color="#E5BC62"
                                            size="sm"
                                            position="absolute"
                                            right="2"
                                            top="50%"
                                            transform="translateY(-50%)"
                                            onClick={() =>
                                                setShowPassword((prev) => !prev)
                                            }
                                            _hover={{
                                                bg: 'rgba(229,188,98,0.1)',
                                            }}
                                        >
                                            {showPassword ? (
                                                <LuEyeOff />
                                            ) : (
                                                <LuEye />
                                            )}
                                        </IconButton>
                                    )}
                                </Box>
                            </Field.Root>
                        )
                    })}
                </Stack>

                {/* Error Message */}
                {error && (
                    <Box
                        bg="#4A2929"
                        border="1px solid"
                        borderColor="#A64B4B"
                        borderRadius="lg"
                        p="3"
                    >
                        <Text
                            fontSize="sm"
                            color="#FFB4B4"
                            lineHeight="1.6"
                        >
                            {error}
                        </Text>
                    </Box>
                )}

                {/* Sign In Button */}
                <Button
                    type="submit"
                    w="100%"
                    h="3.25rem"
                    bg="#C49A42"
                    color="#252525"
                    fontSize="sm"
                    fontWeight="800"
                    letterSpacing="wide"
                    borderRadius="lg"
                    loading={loading}
                    disabled={loading}
                    _hover={{
                        bg: '#E5BC62',
                        transform: 'translateY(-2px)',
                        shadow: 'md',
                    }}
                    _active={{
                        transform: 'translateY(0)',
                    }}
                    transition="all 0.2s"
                >
                    SIGN IN TO YOUR ACCOUNT
                </Button>

                {/* Security Note */}
                <Flex
                    justify="center"
                    align="center"
                    gap="2"
                    pt="2"
                >
                    <LuLockKeyhole size={13} color="#C49A42" />

                    <Text
                        color="#AFAFAF"
                        fontSize="xs"
                    >
                        Your account is protected by secure authentication.
                    </Text>
                </Flex>

            </Stack>
        </Box>
    )
}
