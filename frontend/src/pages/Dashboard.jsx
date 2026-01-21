import React, { useState, useEffect } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [contracts, setContracts] = useState([]);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        fetchContracts();
    }, []);

    const fetchContracts = async () => {
        try {
            const res = await api.get('/contracts');
            setContracts(res.data);
        } catch (error) {
            console.error('Failed to fetch contracts', error);
        }
    };

    const handleTransition = async (id, newStatus) => {
        try {
            await api.post(`/contracts/${id}/transition`, { status: newStatus });
            fetchContracts();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.error || 'Transition failed');
        }
    };

    const getAvailableActions = (status) => {
        switch (status) {
            case 'CREATED':
                return [
                    { label: 'Approve', action: 'APPROVED', style: 'bg-green-600 hover:bg-green-700' },
                    { label: 'Revoke', action: 'REVOKED', style: 'bg-red-600 hover:bg-red-700' }
                ];
            case 'APPROVED':
                return [
                    { label: 'Send to Counterparty', action: 'SENT', style: 'bg-blue-600 hover:bg-blue-700' }
                ];
            case 'SENT':
                return [
                    { label: 'Sign', action: 'SIGNED', style: 'bg-purple-600 hover:bg-purple-700' },
                    { label: 'Revoke', action: 'REVOKED', style: 'bg-red-600 hover:bg-red-700' }
                ];
            case 'SIGNED':
                return [
                    { label: 'Finalize & Lock', action: 'LOCKED', style: 'bg-gray-800 hover:bg-gray-900' }
                ];
            default:
                return [];
        }
    };

    const filteredContracts = contracts.filter(contract => {
        if (filter === 'ALL') return true;
        if (filter === 'ACTIVE') return ['SENT'].includes(contract.status);
        if (filter === 'SIGNED') return ['SIGNED', 'LOCKED'].includes(contract.status);
        if (filter === 'PENDING') return ['CREATED', 'APPROVED'].includes(contract.status);
        return true;
    });

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Contract Dashboard</h1>
                <div className="flex gap-4">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border-gray-300 rounded-md shadow-sm p-2 bg-white border"
                    >
                        <option value="ALL">All Contracts</option>
                        <option value="PENDING">Pending (Created/Approved)</option>
                        <option value="ACTIVE">Active (Sent)</option>
                        <option value="SIGNED">Signed (Signed/Locked)</option>
                    </select>
                    <div className="space-x-4">
                        <Link to="/blueprints/new" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                            New Blueprint
                        </Link>
                        <Link to="/contracts/new" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            New Contract
                        </Link>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg border">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contract Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blueprint</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredContracts.map((contract) => (
                            <tr key={contract.id}>
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{contract.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{contract.blueprint?.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${contract.status === 'LOCKED' ? 'bg-gray-100 text-gray-800' :
                                            contract.status === 'REVOKED' ? 'bg-red-100 text-red-800' :
                                                contract.status === 'SIGNED' ? 'bg-purple-100 text-purple-800' :
                                                    'bg-green-100 text-green-800'}`}>
                                        {contract.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                    {new Date(contract.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                    {getAvailableActions(contract.status).map((btn) => (
                                        <button
                                            key={btn.action}
                                            onClick={() => handleTransition(contract.id, btn.action)}
                                            className={`${btn.style} text-white px-3 py-1 rounded text-xs transition duration-150 ease-in-out`}
                                        >
                                            {btn.label}
                                        </button>
                                    ))}
                                    {contract.status === 'LOCKED' && <span className="text-gray-400 italic">Locked</span>}
                                </td>
                            </tr>
                        ))}
                        {contracts.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No contracts found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
