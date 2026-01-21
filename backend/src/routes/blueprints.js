const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

// GET /api/blueprints - List all blueprints
router.get('/', async (req, res) => {
    try {
        const blueprints = await prisma.blueprint.findMany({
            include: {
                fields: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        res.json(blueprints);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch blueprints' });
    }
});

// POST /api/blueprints - Create a new blueprint
router.post('/', async (req, res) => {
    const { name, fields } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Blueprint name is required' });
    }

    // Basic validation for fields
    if (fields && !Array.isArray(fields)) {
        return res.status(400).json({ error: 'Fields must be an array' });
    }

    try {
        const blueprint = await prisma.blueprint.create({
            data: {
                name,
                fields: {
                    create: fields ? fields.map(field => ({
                        label: field.label,
                        type: field.type,
                        position: field.position
                    })) : []
                }
            },
            include: {
                fields: true
            }
        });
        res.status(201).json(blueprint);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create blueprint' });
    }
});

module.exports = router;
