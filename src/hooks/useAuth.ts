
import { useEffect, useState } from 'react'
import { supabase } from '@/utils/supabase'

interface AuthUser {
    id: string
    email: string
    isAdmin: boolean
}

export function useAuth() {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        const getUserRole = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser()

            if (!authUser) {
                if (active) {
                    setUser(null)
                    setLoading(false)
                }
                return
            }

            const { data, error } = await supabase
                .from('ems-users')
                .select('is_admin')
                .eq('id', authUser.id)
                .single()

            if (!active) return

            if (error) {
                console.error('Failed to get user role:', error.message)
                setUser(null)
            } else {
                setUser({
                    id: authUser.id,
                    email: authUser.email ?? '',
                    isAdmin: data.is_admin,
                })
            }

            setLoading(false)
        }

        getUserRole()

        return () => {
            active = false
        }
    }, [])

    return { user, loading, isAdmin: user?.isAdmin ?? false }
}
