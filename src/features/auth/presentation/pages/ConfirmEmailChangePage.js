import { useState } from 'react';
import { useRouter } from 'next/router';
import AuthShell from '@features/auth/presentation/AuthShell';
import { authService } from '@features/auth/infrastructure/authService';

export default function ConfirmEmailChangePage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);
  const token = typeof router.query.token === 'string' ? router.query.token : '';

  const confirm = async () => {
    if (!token) return setMessage('El enlace no contiene una confirmación válida.');
    setBusy(true);
    setMessage('');
    try {
      const response = await authService.confirmEmailChange(token);
      setMessage(response.detail);
      setDone(true);
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'No se pudo confirmar el cambio de correo.');
    } finally { setBusy(false); }
  };

  return <AuthShell title="Confirmar nuevo correo" subtitle="Confirme que desea usar esta dirección para su cuenta.">
    {message && <p role="status" className="mb-4 text-sm text-[#d9dce0]">{message}</p>}
    {!done && <button type="button" className="go-primary w-full" disabled={busy || !router.isReady} onClick={confirm}>{busy ? 'Confirmando...' : 'Confirmar correo'}</button>}
    {done && <button type="button" className="go-primary w-full" onClick={() => router.push('/users/login')}>Ir a inicio de sesión</button>}
  </AuthShell>;
}
