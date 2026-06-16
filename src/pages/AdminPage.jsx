import React, { useState, useEffect } from 'react';
import { LogOut, Search, Download, CheckCircle, XCircle, Trash2, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    // Check if logged in via localStorage
    const auth = localStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadAppointments();
    }
  }, []);

  const loadAppointments = () => {
    const data = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(data);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@consultorio.com' && password === 'admin123') {
      localStorage.setItem('adminAuth', 'true');
      setIsAuthenticated(true);
      loadAppointments();
      toast.success('Login bem-sucedido');
    } else {
      toast.error('Credenciais inválidas');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
  };

  const updateStatus = (id, newStatus) => {
    const updated = appointments.map(app => app.id === id ? { ...app, status: newStatus } : app);
    setAppointments(updated);
    localStorage.setItem('appointments', JSON.stringify(updated));
    toast.success(`Estado atualizado para ${newStatus}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem a certeza que deseja remover esta consulta?')) {
      const updated = appointments.filter(app => app.id !== id);
      setAppointments(updated);
      localStorage.setItem('appointments', JSON.stringify(updated));
      toast.success('Consulta removida');
    }
  };

  const exportCSV = () => {
    const headers = ['ID', 'Nome', 'Telefone', 'Email', 'Tipo', 'Serviço', 'Data', 'Hora', 'Estado', 'Criado em'];
    const csvData = appointments.map(a => [
      a.id, a.name, a.phone, a.email, a.type, a.service, a.date, a.time, a.status, new Date(a.createdAt).toLocaleString()
    ]);
    
    const csvContent = [headers.join(','), ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `consultas_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Stats
  const today = new Date().toISOString().split('T')[0];
  const totalConsultas = appointments.length;
  const hojeConsultas = appointments.filter(a => a.date === today).length;
  const pendentesConsultas = appointments.filter(a => a.status === 'Pendente').length;

  // Filter & Search
  const filteredAppointments = appointments.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || a.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-beige flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl font-bold text-brand-dark mb-2">Painel Admin</h1>
            <p className="text-brand-text/60">Acesso restrito ao consultório</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-gold bg-gray-50"
                placeholder="admin@consultorio.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1">Senha</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-gold bg-gray-50"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="w-full bg-brand-dark text-white font-medium py-3 rounded-lg hover:bg-brand-natural transition-colors mt-4">
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-brand-dark text-white py-4 shadow-md">
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-xl font-bold">Consultório Admin</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
            <LogOut size={18} />
            <span className="text-sm font-medium hidden md:block">Sair</span>
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-brand-text/60 text-sm font-medium mb-1">Total de Consultas</p>
              <h3 className="text-3xl font-bold text-brand-dark">{totalConsultas}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
              <Calendar size={24} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-brand-text/60 text-sm font-medium mb-1">Consultas Hoje</p>
              <h3 className="text-3xl font-bold text-brand-dark">{hojeConsultas}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500">
              <CheckCircle size={24} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-brand-text/60 text-sm font-medium mb-1">Pendentes</p>
              <h3 className="text-3xl font-bold text-brand-gold">{pendentesConsultas}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
              <Calendar size={24} />
            </div>
          </div>
        </div>

        {/* Table Actions */}
        <div className="bg-white p-6 rounded-t-2xl shadow-sm border border-gray-100 border-b-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="font-heading text-xl font-bold text-brand-dark">Gestão de Consultas</h2>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand-gold w-full"
              />
            </div>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand-gold bg-white"
            >
              <option value="All">Todos os estados</option>
              <option value="Pendente">Pendente</option>
              <option value="Confirmado">Confirmado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
            <button 
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-brand-beige text-brand-dark rounded-lg text-sm font-medium hover:bg-brand-gold hover:text-white transition-colors"
            >
              <Download size={16} />
              Exportar
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-b-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-brand-text/60 uppercase">Paciente</th>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-brand-text/60 uppercase">Detalhes</th>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-brand-text/60 uppercase">Data & Hora</th>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-brand-text/60 uppercase">Estado</th>
                <th className="px-6 py-4 text-xs font-semibold tracking-wider text-brand-text/60 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-brand-text/50">
                    Nenhuma consulta encontrada.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map(app => (
                  <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-brand-dark">{app.name}</div>
                      <div className="text-sm text-brand-text/60">{app.email}</div>
                      <div className="text-sm text-brand-text/60">{app.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <span className="inline-block px-2 py-1 bg-gray-100 rounded text-xs font-medium mb-1">
                          {app.type}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-brand-text">{app.service}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-brand-dark">{app.date}</div>
                      <div className="text-sm text-brand-text/60">{app.time}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${app.status === 'Confirmado' ? 'bg-green-100 text-green-800' : 
                          app.status === 'Cancelado' ? 'bg-red-100 text-red-800' : 
                          'bg-orange-100 text-orange-800'}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {app.status !== 'Confirmado' && (
                          <button 
                            onClick={() => updateStatus(app.id, 'Confirmado')}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                            title="Confirmar"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}
                        {app.status !== 'Cancelado' && (
                          <button 
                            onClick={() => updateStatus(app.id, 'Cancelado')}
                            className="p-1.5 text-orange-600 hover:bg-orange-50 rounded transition-colors"
                            title="Cancelar"
                          >
                            <XCircle size={18} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(app.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Remover"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
