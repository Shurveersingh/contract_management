import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const BlueprintCreation = () => {
    const [name, setName] = useState('');
    const [fields, setFields] = useState([]);
    const navigate = useNavigate();

    const addField = () => {
        setFields([...fields, { label: '', type: 'TEXT' }]);
    };

    const updateField = (index, key, value) => {
        const newFields = [...fields];
        newFields[index][key] = value;
        setFields(newFields);
    };

    const removeField = (index) => {
        const newFields = fields.filter((_, i) => i !== index);
        setFields(newFields);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/blueprints', { name, fields });
            alert('Blueprint created successfully!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Failed to create blueprint');
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Create Contract Blueprint</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Blueprint Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                        required
                    />
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Fields</h2>
                    {fields.map((field, index) => (
                        <div key={index} className="flex gap-4 mb-4 items-end bg-gray-50 p-4 rounded-md">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700">Label</label>
                                <input
                                    type="text"
                                    value={field.label}
                                    onChange={(e) => updateField(index, 'label', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                    required
                                />
                            </div>
                            <div className="w-1/3">
                                <label className="block text-sm font-medium text-gray-700">Type</label>
                                <select
                                    value={field.type}
                                    onChange={(e) => updateField(index, 'type', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                >
                                    <option value="TEXT">Text</option>
                                    <option value="DATE">Date</option>
                                    <option value="CHECKBOX">Checkbox</option>
                                    <option value="SIGNATURE">Signature</option>
                                </select>
                            </div>
                            <button
                                type="button"
                                onClick={() => removeField(index)}
                                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 mb-[1px]"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addField}
                        className="mt-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded hover:bg-indigo-200"
                    >
                        + Add Field
                    </button>
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white px-4 py-3 rounded-md hover:bg-indigo-700 font-medium"
                >
                    Create Blueprint
                </button>
            </form>
        </div>
    );
};

export default BlueprintCreation;
