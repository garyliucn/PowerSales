import { useEffect, useState } from 'react';
import { Sidebar, Header } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { CustomerListView } from './components/CustomerListView';
import { DiagnosisView } from './components/DiagnosisView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { AssetLibraryView } from './components/AssetLibraryView';
import { NoteEntryView } from './components/NoteEntryView';
import { CustomerDetailView } from './components/CustomerDetailView';
import { Customer } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = () => {
    fetch('/api/customers')
      .then(res => res.json())
      .then(data => {
        setCustomers(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  const renderView = () => {
    if (selectedCustomer && activeTab === 'customers') {
      return (
        <CustomerDetailView 
          customer={selectedCustomer} 
          onBack={() => setSelectedCustomerId(null)} 
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardView customers={customers} />;
      case 'customers':
        return <CustomerListView 
          customers={customers} 
          onSelectCustomer={setSelectedCustomerId} 
          onRefresh={fetchCustomers}
        />;
      case 'diagnostics':
        return <DiagnosisView />;
      case 'opportunities':
        return <OpportunitiesView />;
      case 'notes':
        return <NoteEntryView />;
      case 'assets':
        return <AssetLibraryView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] text-slate-400">
            <h3 className="text-xl font-bold">模块正在开发中</h3>
            <p className="text-sm">我们正在为您构建最佳的 {activeTab} 体验。</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="ml-64 transition-all duration-300">
        <Header title={selectedCustomer && activeTab === 'customers' ? 'customerDetail' : activeTab} />
        <main>
          {loading ? (
            <div className="flex items-center justify-center h-[calc(100vh-64px)]">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : renderView()}
        </main>
      </div>
    </div>
  );
}
