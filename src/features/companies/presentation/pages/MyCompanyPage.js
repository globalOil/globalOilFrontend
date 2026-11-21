import { useEffect } from 'react';
import { useRouter } from 'next/router';

import RequirePermission from '@features/auth/presentation/RequirePermission';
import { useAuth } from '@features/auth/presentation/context/AuthContext';

function MyCompanyPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading || !user) return;
    if (!user.empresa_id) {
      void router.replace('/muestras/lotes');
      return;
    }
    void router.replace(`/managment-companies/detail-company/${user.empresa_id}?from=my-company`);
  }, [isLoading, router, user]);

  return <div className="go-empty-state">Cargando mi empresa...</div>;
}

export default function ProtectedMyCompanyPage() {
  return (
    <RequirePermission permissionsAny={['empresas.ver']}>
      <MyCompanyPage />
    </RequirePermission>
  );
}
