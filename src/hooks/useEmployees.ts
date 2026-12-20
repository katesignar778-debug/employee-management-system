
import { useEffect, useState } from 'react'
import {
    EMPLOYEE_TABLE,
    type Employee,
    type EmployeeFormValues,
} from '@/types/employee'
import { notifyTransaction } from '@/utils/notify'
import { supabaseRest } from '@/utils/supabaseRest'
import { supabase } from '@/utils/supabase'

const sortByFirstName = (list: Employee[]) =>
    [...list].sort((a, b) => a.f_name.localeCompare(b.f_name))

async function processPhone(phone: string, action: 'encrypt' | 'decrypt') {
    if (action === 'decrypt' && !phone.startsWith('enc:v1:')) {
        return phone
    }

    const { data, error } = await supabase.functions.invoke('encrypt-phone', {
        body: { action, phone },
    })

    if (error) throw error
    if (!data?.phone) throw new Error('Phone processing failed')

    return data.phone as string
}

async function decryptEmployees(list: Employee[]): Promise<Employee[]> {
    return Promise.all(
        list.map(async (employee) => ({
            ...employee,
            phone: await processPhone(employee.phone, 'decrypt'),
        }))
    )
}

export function useEmployees() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        const loadEmployees = async () => {
            try {
                const { ok, data } = await supabaseRest<Employee[]>(
                    `${EMPLOYEE_TABLE}?select=*&order=f_name.asc`
                )

                if (!ok || !Array.isArray(data)) {
                    throw new Error('Failed to load employees')
                }

                const decrypted = await decryptEmployees(data)

                if (active) setEmployees(sortByFirstName(decrypted))
            } catch (error) {
                console.error('Load employees error:', error)
            } finally {
                if (active) setLoading(false)
            }
        }

        loadEmployees()

        return () => {
            active = false
        }
    }, [])

    const addEmployee = async (values: EmployeeFormValues) => {
        try {
            const encryptedValues = {
                ...values,
                phone: await processPhone(values.phone, 'encrypt'),
            }

            const { ok, data } = await supabaseRest<Employee[]>(EMPLOYEE_TABLE, {
                method: 'POST',
                headers: { Prefer: 'return=representation' },
                body: JSON.stringify(encryptedValues),
            })

            if (!ok || !data?.[0]) throw new Error('Failed to save employee')

            const next = {
                ...data[0],
                phone: values.phone,
            }

            setEmployees((prev) => sortByFirstName([...prev, next]))
            notifyTransaction(true, 'Employee added', 'Failed to add employee')
        } catch (error) {
            console.error('Add employee error:', error)
            notifyTransaction(false, 'Employee added', 'Failed to add employee')
        }
    }

    const updateEmployee = async (id: string, values: EmployeeFormValues) => {
        try {
            const encryptedValues = {
                ...values,
                phone: await processPhone(values.phone, 'encrypt'),
            }

            const { ok } = await supabaseRest<Employee[]>(
                `${EMPLOYEE_TABLE}?id=eq.${encodeURIComponent(id)}`,
                {
                    method: 'PATCH',
                    headers: { Prefer: 'return=representation' },
                    body: JSON.stringify(encryptedValues),
                }
            )

            if (!ok) throw new Error('Failed to update employee')

            setEmployees((prev) =>
                sortByFirstName(
                    prev.map((emp) =>
                        emp.id === id ? { ...emp, ...values } : emp
                    )
                )
            )

            notifyTransaction(true, 'Employee updated', 'Failed to update employee')
        } catch (error) {
            console.error('Update employee error:', error)
            notifyTransaction(false, 'Employee updated', 'Failed to update employee')
        }
    }

    const deleteEmployee = async (id: string) => {
        const { ok } = await supabaseRest<null>(
            `${EMPLOYEE_TABLE}?id=eq.${encodeURIComponent(id)}`,
            { method: 'DELETE' }
        )

        if (!ok) {
            notifyTransaction(false, 'Employee deleted', 'Failed to delete employee')
            return
        }

        setEmployees((prev) => prev.filter((emp) => emp.id !== id))
        notifyTransaction(true, 'Employee deleted', 'Failed to delete employee')
    }

    return { employees, loading, addEmployee, updateEmployee, deleteEmployee }
}
