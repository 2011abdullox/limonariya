import PageLayout from '../components/layout/PageLayout';
import PageHeader from '../components/ui/PageHeader';
import CostCalculator from '../components/sections/CostCalculator';
import CostsSkeleton from '../components/skeletons/CostsSkeleton';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getPackages } from '../services/api';

export default function Costs() {
  const { data, loading, error, retry } = useAsyncData(getPackages);

  return (
    <PageLayout>
      <PageHeader
        title="Xarajatlar kalkulyatori"
        subtitle="Paket va mehmonlar sonini tanlab, tadbiringizning aniq qiymatini hisoblang"
      />

      {loading ? (
        <CostsSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : !data?.packages || data.packages.length === 0 ? (
        <EmptyState
          title="Hisob-kitob ma'lumotlari topilmadi"
          description="Hozircha paket narxlari ro'yxati bo'sh."
        />
      ) : (
        <CostCalculator packagesData={data} />
      )}
    </PageLayout>
  );
}
