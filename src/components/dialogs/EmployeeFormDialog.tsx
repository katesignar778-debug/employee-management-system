
import { useState, type FormEvent } from 'react'
import {
    Button,
    CloseButton,
    Dialog,
    Field,
    Input,
    Portal,
    SimpleGrid,
} from '@chakra-ui/react'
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
            placement='center'
        >
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner px='1rem'>
                    <Dialog.Content maxW='32rem' borderRadius='sm'>
                        <form onSubmit={handleSubmit}>
                            <Dialog.Header>
                                <Dialog.Title fontSize='1.125rem'>
                                    {employee ? 'Update Employee' : 'Add Employee'}
                                </Dialog.Title>
                            </Dialog.Header>

                            <Dialog.Body>
                                <SimpleGrid
                                    columns={{ base: 1, md: 2 }}
                                    gap='0.875rem'
                                >
                                    {EMPLOYEE_FIELDS.map((field) => (
                                        <Field.Root
                                            key={field.key}
                                            required={field.required}
                                            invalid={!!errors[field.key]}
                                        >
                                            <Field.Label fontSize='0.8125rem'>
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
                                                h='2.5rem'
                                                fontSize='0.875rem'
                                            />

                                            {errors[field.key] && (
                                                <Field.ErrorText>
                                                    {errors[field.key]}
                                                </Field.ErrorText>
                                            )}
                                        </Field.Root>
                                    ))}
                                </SimpleGrid>
                            </Dialog.Body>

                            <Dialog.Footer gap='0.5rem'>
                                <Button
                                    type='button'
                                    variant='outline'
                                    size='sm'
                                    onClick={onClose}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type='submit'
                                    size='sm'
                                    loading={saving}
                                >
                                    {employee ? 'Update' : 'Add'}
                                </Button>
                            </Dialog.Footer>

                            <Dialog.CloseTrigger asChild>
                                <CloseButton size='sm' />
                            </Dialog.CloseTrigger>
                        </form>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}
