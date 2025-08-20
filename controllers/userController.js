let User = require('../model/user')



exports.getAllUsers = async (req, res) => {
  let users = await User.find();
  res.status(200).json(users);
};


exports.getUser = async (req, res) => {
  let user = await User.findById(req.params.id)

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.status(200).json(user);
};


exports.createUser = async (req, res) => {
  let { name, email, age } = req.body;

  let exists = await User.findOne({ email });

  if (exists) {
    return res.status(400).json({ message: 'Email already exists' });
  }

  let user = await User.create({ name, email, age });
  res.status(201).json(user);
};


exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Invalid or missing user ID' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    
    if (updatedData.email && updatedData.email !== user.email) {
      const emailExists = await User.findOne({ email: updatedData.email });
      if (emailExists) {
        return res.status(400).json({ message: 'Email already in use by another user' });
      }
    }

    const updatedUser = await User.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updatedUser);
  } catch (err) {
    console.error(' Error updating user:', err);
    res.status(500).json({ message: 'Server error' });
  }
};



exports.deleteUser = async (req, res) => {
  let { id } = req.params;
  
  let user = await User.findById(id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  await User.findByIdAndDelete(id)
  res.status(200).json(user);
};


function greet(name, callback){
  console.log(` hello${name}`)
  callback()
}

function saybye(){
  console.log('saybye')
}

greet('savad',saybye);

async function fetchWeather(){
  let data = await fetch(url)
}

