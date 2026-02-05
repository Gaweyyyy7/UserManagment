const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Validate name (only letters, spaces, hyphens, apostrophes - no numbers or special chars like @)
function validateName(name) {
  if (!name || typeof name !== 'string') {
    return { valid: false, message: 'Name is required' };
  }
  
  const trimmedName = name.trim();
  if (!trimmedName) {
    return { valid: false, message: 'Name cannot be empty' };
  }
  
  // Check for numbers
  if (/\d/.test(trimmedName)) {
    return { valid: false, message: 'Name cannot contain numbers' };
  }
  
  // Check for special characters (allow only letters, spaces, hyphens, apostrophes)
  if (!/^[A-Za-z\s'-]+$/.test(trimmedName)) {
    return { valid: false, message: 'Name cannot contain special characters like @, #, $, etc.' };
  }
  
  return { valid: true };
}

// Validate date (not in future)
function validateDate(dateString) {
  if (!dateString) {
    return { valid: false, message: 'Date of birth is required' };
  }
  
  const selectedDate = new Date(dateString);
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  
  if (selectedDate > today) {
    return { valid: false, message: 'Date of birth cannot be in the future' };
  }
  
  return { valid: true };
}

// Create a new user
router.post('/', async (req, res) => {
  try {
    // Validate first name
    const firstNameValidation = validateName(req.body.firstName);
    if (!firstNameValidation.valid) {
      return res.status(400).json({ message: `First Name: ${firstNameValidation.message}` });
    }
    
    // Validate last name
    const lastNameValidation = validateName(req.body.lastName);
    if (!lastNameValidation.valid) {
      return res.status(400).json({ message: `Last Name: ${lastNameValidation.message}` });
    }
    
    // Validate date
    const dateValidation = validateDate(req.body.age);
    if (!dateValidation.valid) {
      return res.status(400).json({ message: dateValidation.message });
    }
    
    // Trim names and email
    req.body.firstName = req.body.firstName.trim();
    req.body.lastName = req.body.lastName.trim();
    req.body.email = req.body.email ? req.body.email.trim().toLowerCase() : req.body.email;
    
    // Validate email format
    if (!req.body.email || !req.body.email.includes('@')) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }
    
    // Check if email already exists before creating (case-insensitive)
    const existingUser = await User.findOne({ 
      email: { $regex: new RegExp(`^${req.body.email}$`, 'i') }
    });
    
    if (existingUser) {
      console.log('Duplicate email detected:', req.body.email, 'Existing user:', existingUser.email);
      return res.status(400).json({ message: 'Email already exists. Please use a different email address.' });
    }
    
    // Log the data being saved
    console.log('Creating user with data:', {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      age: req.body.age,
      gender: req.body.gender,
      mobileNo: req.body.mobileNo,
      hasPassword: !!req.body.password
    });
    
    const user = new User(req.body);
    
    // Validate the user object before saving
    const validationError = user.validateSync();
    if (validationError) {
      console.error('Validation error:', validationError.errors);
      const errors = Object.values(validationError.errors).map(err => err.message);
      return res.status(400).json({ message: errors.join(', ') });
    }
    
    const savedUser = await user.save();
    console.log('User saved successfully:', savedUser._id);
    
    res.status(201).json({ message: 'User created successfully', user: savedUser });
  } catch (error) {
    console.error('Error creating user:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      code: error.code,
      keyPattern: error.keyPattern,
      errors: error.errors
    });
    
    if (error.code === 11000) {
      // Extract the field that caused the duplicate key error
      const field = Object.keys(error.keyPattern)[0];
      res.status(400).json({ message: `${field === 'email' ? 'Email' : field} already exists. Please use a different ${field === 'email' ? 'email address' : field}.` });
    } else if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      res.status(400).json({ message: errors.join(', ') });
    } else {
      res.status(400).json({ message: error.message || 'Failed to create user. Please check all fields are filled correctly.' });
    }
  }
});

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a single user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a user
router.put('/:id', async (req, res) => {
  try {
    // Validate first name if provided
    if (req.body.firstName !== undefined) {
      const firstNameValidation = validateName(req.body.firstName);
      if (!firstNameValidation.valid) {
        return res.status(400).json({ message: `First Name: ${firstNameValidation.message}` });
      }
      req.body.firstName = req.body.firstName.trim();
    }
    
    // Validate last name if provided
    if (req.body.lastName !== undefined) {
      const lastNameValidation = validateName(req.body.lastName);
      if (!lastNameValidation.valid) {
        return res.status(400).json({ message: `Last Name: ${lastNameValidation.message}` });
      }
      req.body.lastName = req.body.lastName.trim();
    }
    
    // Validate date if provided
    if (req.body.age !== undefined) {
      const dateValidation = validateDate(req.body.age);
      if (!dateValidation.valid) {
        return res.status(400).json({ message: dateValidation.message });
      }
    }
    
    // Trim and lowercase email if provided
    if (req.body.email !== undefined) {
      req.body.email = req.body.email.trim().toLowerCase();
      
      // Validate email format
      if (!req.body.email || !req.body.email.includes('@')) {
        return res.status(400).json({ message: 'Please enter a valid email address' });
      }
      
      // Check if email already exists for another user (case-insensitive)
      const existingUser = await User.findOne({ 
        email: { $regex: new RegExp(`^${req.body.email}$`, 'i') },
        _id: { $ne: req.params.id } // Exclude current user
      });
      
      if (existingUser) {
        console.log('Duplicate email detected on update:', req.body.email, 'Existing user:', existingUser.email);
        return res.status(400).json({ message: 'Email already exists. Please use a different email address.' });
      }
    }
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'User updated successfully', user });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      res.status(400).json({ message: `${field === 'email' ? 'Email' : field} already exists. Please use a different ${field === 'email' ? 'email address' : field}.` });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Delete a user
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
