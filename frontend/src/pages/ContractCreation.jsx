import React, { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const ContractCreation = () => {
    const [blueprints, setBlueprints] = useState([]);
    const [selectedBlueprintId, setSelectedBlueprintId] = useState('');
    const [contractName, setContractName] = useState('');
    const [fieldValues, setFieldValues] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBlueprints = async () => {
            try {
                const res = await api.get('/blueprints');
                setBlueprints(res.data);
            } catch (error) {
                console.error('Failed to fetch blueprints', error);
            }
        };
        fetchBlueprints();
    }, []);

    const handleBlueprintChange = (e) => {
        const id = e.target.value;
        setSelectedBlueprintId(id);
        setFieldValues({}); // Reset values when blueprint changes
    };

    const selectedBlueprint = blueprints.find(b => b.id === selectedBlueprintId);

    const handleFieldChange = (label, value) => {
        setFieldValues({
            ...fieldValues,
            [label]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedBlueprintId) return;

        // Transform fieldValues to array format expected by backend (or align backend expectations)
        // Backend Implementation Plan said: "Contract Creation ... Auto-generate contract fields ... Fill values"
        // My backend `contracts.js` expects `fieldValues` array or similar.
        // Let's look at `contracts.js` again. It did:
        // const providedField = fieldValues && fieldValues.find(f => f.label === bpField.label);
        // So backend expects an array of objects { label, value }.

        const submissionData = Object.keys(fieldValues).map(label => ({
            label,
            value: fieldValues[label]
        }));

        try {
            await api.post(`/contracts/from-blueprint/${selectedBlueprintId}`, {
                name: contractName,
                fieldValues: submissionData
            });
            alert('Contract created successfully!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Failed to create contract');
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Create New Contract</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Contract Name</label>
                    <input
                        type="text"
                        value={contractName}
                        onChange={(e) => setContractName(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Select Blueprint</label>
                    <select
                        value={selectedBlueprintId}
                        onChange={handleBlueprintChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                        required
                    >
                        <option value="">-- Select a Blueprint --</option>
                        {blueprints.map(bp => (
                            <option key={bp.id} value={bp.id}>{bp.name}</option>
                        ))}
                    </select>
                </div>

                {selectedBlueprint && (
                    <div className="bg-gray-50 p-6 rounded-md space-y-4">
                        <h2 className="text-xl font-semibold border-b pb-2">Contract Details</h2>
                        {selectedBlueprint.fields.map((field) => (
                            <div key={field.id}>
                                <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                                {field.type === 'TEXT' && (
                                    <input
                                        type="text"
                                        onChange={(e) => handleFieldChange(field.label, e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        required
                                    />
                                )}
                                {field.type === 'DATE' && (
                                    <input
                                        type="date"
                                        onChange={(e) => handleFieldChange(field.label, e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        required
                                    />
                                )}
                                {field.type === 'CHECKBOX' && (
                                    <input
                                        type="checkbox"
                                        onChange={(e) => handleFieldChange(field.label, e.target.checked ? 'true' : 'false')}
                                        className="mt-1 h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                    />
                                )}
                                {/* For SIGNATURE, just a placeholder text input for now or standard text */}
                                {field.type === 'SIGNATURE' && (
                                    <div className="mt-1 p-2 border border-gray-300 bg-gray-100 text-gray-500 text-sm italic rounded">
                                        Signature fields are handled in the signing phase.
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white px-4 py-3 rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50"
                    disabled={!selectedBlueprintId}
                >
                    Generate Contract
                </button>
            </form>
        </div>
    );
};

export default ContractCreation;
