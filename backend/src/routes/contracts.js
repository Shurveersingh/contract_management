const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { validateTransition } = require('../services/lifecycle');
const router = express.Router();
const prisma = new PrismaClient();

// GET /api/contracts - List all contracts
router.get('/', async (req, res) => {
    try {
        const contracts = await prisma.contract.findMany({
            include: {
                fields: true,
                blueprint: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        res.json(contracts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch contracts' });
    }
});

// POST /api/contracts/from-blueprint/:blueprintId - Create contract from blueprint
router.post('/from-blueprint/:blueprintId', async (req, res) => {
    const { blueprintId } = req.params;
    const { name, fieldValues } = req.body; // fieldValues is { [fieldLabel]: value } or similar, but prompt said "ContractField" has value

    if (!name) {
        return res.status(400).json({ error: 'Contract name is required' });
    }

    try {
        const blueprint = await prisma.blueprint.findUnique({
            where: { id: blueprintId },
            include: { fields: true }
        });

        if (!blueprint) {
            return res.status(404).json({ error: 'Blueprint not found' });
        }

        // Map blueprint fields to contract fields
        // We expect the client to provide values for these fields in `fieldValues` array or object.
        // Let's assume request body has `fields`: [{ label: 'xxx', value: 'yyy' }] matching the blueprint constraints if needed
        // OR simpler: just take what's given, but typically we want to ensure we copy the structure.
        // The prompt says "Auto-generate contract fields", implying we copy the blueprint's structure.

        const contractFieldsData = blueprint.fields.map(bpField => {
            // Find provided value for this field
            const providedField = fieldValues && fieldValues.find(f => f.label === bpField.label);
            return {
                label: bpField.label,
                type: bpField.type,
                value: providedField ? String(providedField.value) : '' // Default to empty string if not provided
            };
        });

        const contract = await prisma.contract.create({
            data: {
                name,
                blueprintId,
                status: 'CREATED',
                fields: {
                    create: contractFieldsData
                }
            },
            include: {
                fields: true
            }
        });

        res.status(201).json(contract);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create contract' });
    }
});

// POST /api/contracts/:id/transition - Change contract status
router.post('/:id/transition', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ error: 'New status is required' });
    }

    try {
        const contract = await prisma.contract.findUnique({
            where: { id }
        });

        if (!contract) {
            return res.status(404).json({ error: 'Contract not found' });
        }

        try {
            validateTransition(contract.status, status);
        } catch (validationError) {
            return res.status(400).json({ error: validationError.message });
        }

        const updatedContract = await prisma.contract.update({
            where: { id },
            data: { status },
            include: { fields: true }
        });

        res.json(updatedContract);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update contract status' });
    }
});

module.exports = router;
