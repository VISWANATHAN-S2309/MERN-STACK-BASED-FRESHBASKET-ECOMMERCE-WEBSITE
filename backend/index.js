// Backend server.js
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const shortid = require('shortid');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'], // Allow both dev servers
  methods: ['GET', 'POST', 'PUT'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
// MongoDB connection
mongoose.connect('mongodb://localhost:27017/fresh', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

// Mongoose Schemas
const UserSchema = new mongoose.Schema({
    name: String,
    mobile: String,
    email: { type: String, unique: true },
    password: String,
    address: String
});

const OrderSchema = new mongoose.Schema({
    orderId: { type: String, default: shortid.generate },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    delivery_address: String,
    payment_method: String,
    status: { 
        type: String, 
        enum: ['pending', 'shipped', 'delivered', 'cancelled'], 
        default: 'pending' 
    },
    order_date: { type: Date, default: Date.now },
    total_price: Number,
    items: [{
        itemId: String,
        name: String,
        price: Number,
        quantity: Number,
        image: String
    }],
    trackingNumber: { type: String, default: '' },
    estimatedDelivery: Date,
    deliveryDate: Date
});

const User = mongoose.model('User', UserSchema);
const Order = mongoose.model('Order', OrderSchema);

const JWT_SECRET = 'your_jwt_secret_key';

// Middleware to verify JWT token
const auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ error: 'Authorization token required' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

// API Routes
app.post('/api/register', async (req, res) => {
    const { name, mobile, email, password, default_address } = req.body;
    
    if (!default_address) {
        return res.status(400).json({ error: 'Default address is required!' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            mobile,
            email,
            password: hashedPassword,
            address: default_address
        });
        await newUser.save();
        
        res.status(201).json({ message: 'Thank you for registering!' });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: `An error occurred: ${err.message}` });
    }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password!' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password!' });
        }

        const token = jwt.sign(
            { userId: user._id, name: user.name },
            JWT_SECRET,
            { expiresIn: '1h' }
        );
        
        res.json({ 
            message: 'Login successful!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (err) {
        res.status(500).json({ error: 'Authentication error' });
    }
});

// Protected routes below
app.post('/api/orders', auth, async (req, res) => {
    try {
        const { address, payment, total_price, items } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Your cart is empty!' });
        }

        const newOrder = new Order({
            user: req.user.userId,
            delivery_address: address,
            payment_method: payment,
            total_price: parseFloat(total_price),
            items: items
        });
        
        await newOrder.save();
        
        res.json({ 
            message: 'Order placed successfully!',
            orderId: newOrder.orderId
        });
    } catch (err) {
        res.status(500).json({ error: `Error placing order: ${err.message}` });
    }
});

app.get('/api/user/orders', auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.userId })
            .sort({ order_date: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/orders', auth, async (req, res) => {
    try {
        // In real app, add admin check here
        const orders = await Order.find().populate('user', 'name email');
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/admin/orders/:id', auth, async (req, res) => {
    try {
        // In real app, add admin check here
        const { id } = req.params;
        const { status, trackingNumber, estimatedDelivery, deliveryDate } = req.body;
        
        const updateData = { status };
        if (trackingNumber) updateData.trackingNumber = trackingNumber;
        if (estimatedDelivery) updateData.estimatedDelivery = new Date(estimatedDelivery);
        if (deliveryDate) updateData.deliveryDate = new Date(deliveryDate);
        
        await Order.findByIdAndUpdate(id, updateData);
        res.json({ message: 'Order status updated successfully!' });
    } catch (err) {
        res.status(500).json({ error: `Error updating order: ${err.message}` });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));