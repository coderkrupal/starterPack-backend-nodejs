const express = require('express');
const Menu = require("../models/Menu");
const router = express.Router();



//hotel post data 

router.post('/menu', async (req, res) => {
  try {
    const data = req.body;
    const newMenu = new Menu(data)
    const savedMenu = await newMenu.save()
    res.status(200).json(savedMenu);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: 'internal server errror' })
  }
})


// menu get method

router.get('/menu', async (req, res) => {
  try {
    const data = await Menu.find();
    console.log("data is fetched")
    res.status(200).json(data)
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: 'internal server errror' })
  }
})


router.get('/menu/:tasteType', async (req, res) => {
  try {
    const tasteType = req.params.tasteType;

    if (!['sour', 'spicy', 'sweet'].includes(tasteType)) {
      return res.status(400).json({ error: 'Invalid work type' });
    }

    const response = await Person.find({ taste: tasteType });

    if (response.length === 0) {
      return res.status(404).json({ message: 'No data found' });
    }

    res.status(200).json(response);

  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router