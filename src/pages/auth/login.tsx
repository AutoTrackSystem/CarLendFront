import { useState, FormEvent } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services';
import Input from '@/components/Input';
import Button from '@/components/Button';
import styles from '@/styles/pages/Auth.module.scss';

export default function Login() {
    const router = useRouter();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await authService.login(formData);
            login(response);

            // Redirect based on user type
            if (response.company) {
                router.push('/company/dashboard');
            } else if (response.client) {
                router.push('/client/dashboard');
            } else {
                router.push('/');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al iniciar sesión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <h1 className={styles.authTitle}>Iniciar Sesión</h1>
                    <p className={styles.authSubtitle}>
                        Bienvenido de vuelta a Carlend
                    </p>
                </div>

                <form onSubmit={handleSubmit} className={styles.authForm}>
                    {error && <div className={styles.error}>{error}</div>}

                    <Input
                        label="Correo Electrónico"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="tu@email.com"
                        required
                        fullWidth
                    />

                    <Input
                        label="Contraseña"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="••••••••"
                        required
                        fullWidth
                    />

                    <Button type="submit" loading={loading} fullWidth size="large">
                        Iniciar Sesión
                    </Button>
                </form>

                <div className={styles.authFooter}>
                    <p>
                        ¿No tienes cuenta?{' '}
                        <Link href="/auth/register-client" className={styles.link}>
                            Regístrate como cliente
                        </Link>
                    </p>
                    <p>
                        ¿Eres una empresa?{' '}
                        <Link href="/auth/register-company" className={styles.link}>
                            Regístrate aquí
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
