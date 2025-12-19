const express = require('express');
const Person = require("../models/Person")
const router = express.Router();


router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newPerson = new Person(data)
        const savedPerson = await newPerson.save()
        res.status(200).json(savedPerson);
    } catch (error) {
        console.log("error", error);
        res.status(500).json({ error: 'internal server errror' })
    }
})


router.get('/', async (req, res) => {
    try {
        const data = await Person.find();
        console.log("data is fetched")
        res.status(200).json(data)
    } catch (error) {
        console.log("error", error);
        res.status(500).json({ error: 'internal server errror' })
    }
})

router.put('/:id', async (req, res) => {
    try {
        console.log("PARAM ID:", req.params.id);   // 👈 ADD THIS
        console.log("BODY:", req.body);             // 👈 ADD THIS

        const personId = req.params.id;

        const response = await Person.findByIdAndUpdate(
            personId,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        console.log("DB RESPONSE:", response);      // 👈 ADD THIS

        if (!response) {
            return res.status(404).json({ error: 'person not found' });
        }

        res.status(200).json(response);

    } catch (error) {
        console.error("ERROR:", error);
        res.status(500).json({ error: 'internal server error' });
    }
});


router.get('/:workType', async (req, res) => {
    try {
        const workType = req.params.workType;

        if (!['chef', 'manager', 'waiter'].includes(workType)) {
            return res.status(400).json({ error: 'Invalid work type' });
        }

        const response = await Person.find({ work: workType });

        if (response.length === 0) {
            return res.status(404).json({ message: 'No data found' });
        }

        res.status(200).json(response);

    } catch (error) {
        console.log("error", error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


module.exports = router;
